///|
pub fn is_mobile_user_agent(user_agent : String) -> Bool {
  ["iPhone", "iPad", "iPod", "Android"].any(fn(platform) {
    user_agent.contains(platform)
  })
}

///|
pub fn default_antialias(is_mobile : Bool) -> Bool {
  !is_mobile
}

///|
pub fn selected_antialias(stored : String, is_mobile : Bool) -> Bool {
  stored_bool_preference(stored, default_antialias(is_mobile))
}
