///|
let kodiak_bot_names : FixedArray[String] = FixedArray::from_array([
  "Agent Smith", "Alexa", "AM", "Android", "Android 16", "Android 17", "ATLAS", "Atom",
  "Ava", "A.X.L.", "B9", "Ballora", "Bastion", "Baymax", "Bender", "Bishop", "Bixby",
  "BMO", "BonBon", "Bot", "Burn-E", "C-3PO", "CHAPPiE", "ChatGPT", "Chica", "CircusBaby",
  "Claude", "Clippy", "Cortana", "CPU", "Curiosity", "Cyborg", "Data", "Dolores",
  "Droid", "Drone", "EDI", "Ennard", "Eve", "Fargo", "Freddy", "FuntimeFoxy", "Gemini",
  "GLaDOS", "Hal9000", "Herobrine", "HK-47", "Hugin", "IG99", "Insp. Gadget", "IronGiant",
  "Jaeger", "Jasper", "Johnny5", "K-2SO", "KITT", "Legion", "Lore", "Mach IV", "Mech",
  "Maeve", "Maven", "Megatron", "Minireena", "MoltenFreddy", "MQ-1", "MQ-9", "Munin",
  "Otto", "P-body", "PizzaBear", "Project 2501", "Quark", "R2-D2", "Rev-9", "Rex",
  "Robot", "Roomba", "Rosey", "Rufus", "ScrapBaby", "ScrapTrap", "Sentinel", "SHODAN",
  "Siri", "Speedy", "Spot", "Springtrap", "T-1000", "T-800", "Talos", "Terminator",
  "Tron", "Trurl", "UAV", "OptimusPrime", "Ultron", "Vision", "Wall-E", "WarriorAI",
  "Wheatly", "Wintermute", "Zuck",
])

///|
pub fn random_bot_name(rng : Rng) -> String {
  kodiak_bot_names[rng.gen_range_i32(0, kodiak_bot_names.length() - 1)]
}
