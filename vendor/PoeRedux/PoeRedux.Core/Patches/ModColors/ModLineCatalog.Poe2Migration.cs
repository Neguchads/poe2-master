namespace PoeRedux.Patches.ModColors;

public static partial class ModLineCatalog
{
    // Present in the live PoE2 stat_descriptions.csd and the tiny profile, but
    // absent from the generated Redux catalog. Defaults remain disabled.
    private static IReadOnlyList<ModLine> Poe2WithMigration => [.. Poe2,
        new("monster_life_+%_final_from_map", "#% more maximum Life", "Monsters"),
        new("map_players_cannot_gain_flask_charges", "Players cannot gain Flask Charges", "Players"),
        new("map_heist_monster_life_+%_final_from_sextant", "Monsters have #% more Life", "Monsters")
    ];
}
