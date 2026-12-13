// C# adaptations of MIT tiny-poe2smoother targeting/transform/client_strings/datc64.
// See THIRD-PARTY-NOTICES.md for the pinned source and license. No Rust/ooz code linked.
using System.Buffers.Binary;
using System.Text;
using System.Text.RegularExpressions;
using LibBundle3.Nodes;
using PoeRedux.Patches;

namespace Poe2Master;

internal static class TinyTree
{
    public static IEnumerable<(FileNode File, string Path)> Files(DirectoryNode root, string prefix = "")
    {
        foreach (var node in root.Children)
        {
            var path = prefix + node.Name;
            if (node is DirectoryNode directory)
                foreach (var file in Files(directory, path + "/")) yield return file;
            else if (node is FileNode file) yield return (file, path.ToLowerInvariant());
        }
    }
}

/// <summary>Clears only SoundEvents/SoundParams bodies, retaining animation/render data.</summary>
public sealed class TinySounds(string id) : IPatch
{
    public string Id => id;
    public string Name => id switch { "skill-sounds" => "Mute skill sounds", "monster-sounds" => "Mute monster sounds", _ => "Mute effect sounds" };
    public string Description => "Tiny sound adapter; music, dialogue, startup and protected mechanics remain.";

    // Protect all mechanics subtrees as a conservative extension of tiny's
    // individual protected prefixes; detection/render files must stay intact.
    public static bool Targets(string path, string id)
    {
        path = path.ToLowerInvariant();
        if (path.Contains("characterselection") || path.Contains("char_selection") || path.Contains("login") ||
            path.Contains("atlasofworldsbosses") || path.Contains("/league_") || path.Contains("/ground_effects")) return false;
        if (!new[] { ".ao", ".aoc", ".ot", ".otc" }.Any(path.EndsWith)) return false;
        bool spells = path.StartsWith("metadata/effects/spells/"), monsterSpells = path.StartsWith("metadata/effects/spells/monsters_effects/");
        return id switch
        {
            "skill-sounds" => spells && !monsterSpells,
            "monster-sounds" => monsterSpells || path.StartsWith("metadata/monsters/"),
            _ => new[] { "metadata/effects/", "metadata/characters/", "metadata/monsters/", "metadata/terrain/", "metadata/environment/" }.Any(path.StartsWith)
        };
    }

    public void Collect(DirectoryNode root, PatchPlan plan)
    {
        foreach (var (file, path) in TinyTree.Files(root)) if (Targets(path, id)) plan.Add(file, Edit);
    }

    // Match balanced named blocks and respect quoted braces/comments. Invalid or
    // non-UTF16 input is left unchanged rather than guessing at binary content.
    public static byte[]? Edit(byte[] bytes)
    {
        if (bytes.Length < 2 || bytes[0] != 255 || bytes[1] != 254 || bytes.Length % 2 != 0) return null;
        string text;
        try { text = new UnicodeEncoding(false, false, true).GetString(bytes, 2, bytes.Length - 2); }
        catch (DecoderFallbackException) { return null; }
        var matches = Regex.Matches(text, @"(?m)^[\t ]*(?:SoundEvents|SoundParams)\s*\{");
        foreach (Match match in matches.Reverse())
        {
            int start = match.Index + match.Length, depth = 1, end = start;
            bool quoted = false, lineComment = false;
            for (; end < text.Length && depth > 0; end++)
            {
                char c = text[end];
                if (lineComment) { if (c == '\n') lineComment = false; continue; }
                if (!quoted && c == '/' && end + 1 < text.Length && text[end + 1] == '/') { lineComment = true; continue; }
                if (c == '"' && (end == 0 || text[end - 1] != '\\')) quoted = !quoted;
                if (!quoted) { if (c == '{') depth++; if (c == '}') depth--; }
            }
            if (depth != 0) return null;
            text = text.Remove(start, end - start - 1).Insert(start, "\r\n");
        }
        return [255, 254, .. Encoding.Unicode.GetBytes(text)];
    }
}

/// <summary>Appends compact English strings without overwriting shared DAT heap entries.</summary>
public sealed class TinyCompact : IPatch
{
    public string Id => "compact-mod-lines";
    public string Name => "Compact English modifiers";
    public string Description => "Tiny adapter: P/S affix labels and compact tier/level text (English client).";
    public void Collect(DirectoryNode root, PatchPlan plan)
    {
        foreach (var (file, path) in TinyTree.Files(root))
            if (path == "data/balance/clientstrings.datc64") plan.Add(file, Edit);
    }

    public static byte[]? Edit(byte[] bytes)
    {
        if (bytes.Length < 12) return null;
        uint count = BinaryPrimitives.ReadUInt32LittleEndian(bytes);
        if (count == 0 || count > int.MaxValue) return null;
        int marker = -1, rowLength = 0;
        for (int i = 4; i <= bytes.Length - 8; i++)
            if ((i - 4) % count == 0 && (i - 4) / count >= 16 && bytes.AsSpan(i, 8).SequenceEqual(new byte[] { 187,187,187,187,187,187,187,187 }))
            { marker = i; rowLength = (int)((i - 4) / count); break; }
        if (marker < 0) return null;
        var wanted = new Dictionary<string, string> { ["ModDescriptionLinePrefix"] = "P \"{0}\"", ["ModDescriptionLineSuffix"] = "S \"{0}\"", ["ModDescriptionLineTier"] = " T{0}", ["ModDescriptionLineTierLevel"] = " T{0} L{1}" };
        using var output = new MemoryStream(); output.Write(bytes);
        Span<byte> pointer = stackalloc byte[8];
        for (int row = 0; row < count; row++)
        {
            int cell = 4 + row * rowLength;
            string? key = ReadString(bytes, marker, cell);
            if (key is null || !wanted.TryGetValue(key, out var replacement)) continue;
            string? current = ReadString(bytes, marker, cell + 8);
            if (current is null || !current.Contains("{0}")) throw new InvalidDataException("ClientStrings layout changed; compact patch aborted.");
            if (current == replacement) continue;
            ulong offset = (ulong)(output.Length - marker);
            output.Position = output.Length; output.Write(Encoding.Unicode.GetBytes(replacement)); output.Write(new byte[4]);
            output.Position = cell + 8; BinaryPrimitives.WriteUInt64LittleEndian(pointer, offset); output.Write(pointer);
        }
        return output.ToArray();
    }

    private static string? ReadString(byte[] bytes, int heap, int cell)
    {
        ulong offset = BinaryPrimitives.ReadUInt64LittleEndian(bytes.AsSpan(cell, 8));
        if (offset < 8 || offset > (ulong)(bytes.Length - heap - 2)) return null;
        int start = heap + (int)offset;
        for (int end = start; end + 1 < bytes.Length && end - start <= 600; end += 2)
            if (bytes[end] == 0 && bytes[end + 1] == 0)
                return Encoding.Unicode.GetString(bytes, start, end - start);
        return null;
    }
}
