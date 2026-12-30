/* ------------------------------------------------------------------
   THIS IS THE FILE TO EDIT.

   Pictures: drop them in the images folder and write the path, like
   image: "images/my-game.png". Roblox's 1920x1080 thumbnails fit as is.
   Leave image empty and the site draws a cover from your logo instead.

   Any line you don't need can stay empty ("") and it won't show.
------------------------------------------------------------------- */

const SITE = {

  // Turns on the "Join the group" button up top.
  group: "https://www.roblox.com/communities/267313298/lua-State",

  // One game gets the whole section to itself, with its features.
  // Add a second (newest first) and the section becomes a list to pick from.
  games: [
    {
      name: "3D Printing Tycoon",
      genre: "Tycoon",
      status: "Out now",
      text: "Turn your garage into a 3D printing business. Customers email you their orders. Load the right color, watch it print layer by layer, then send it off with your delivery drone to get paid.",
      features: [
        "Print anything from a simple cube to a dragon or a battle mech",
        "Unlock printers, each faster than the last",
        "Hire workers to take orders, run your printers and ship for you",
        "Advertise your shop, from flyers to a TV commercial",
        "Rebirth for permanent boosts, better printers and more workstations",
        "Free prize wheel spins, daily rewards and leaderboards"
      ],
      image: "https://tr.rbxcdn.com/180DAY-770eb755c247473c4a675e6711d5a398/768/432/Image/Png/noFilter",
      play: "https://www.roblox.com/games/77069469429799/3D-Printing-Tycoon",
      trailer: ""     // YouTube link
    }
  ],

  // note is the small text on the right. Links with no url show as "soon".
  links: [
    { name: "Roblox group", url: "https://www.roblox.com/communities/267313298/lua-State", note: "Free cash and potions in game" },
    { name: "YouTube",      url: "https://www.youtube.com/channel/UCsWmnbyR4egmvX0guQqOKww", note: "" },
    { name: "X",            url: "https://x.com/luastatestudios", note: "@luastatestudios" },
    { name: "Email",        url: "mailto:luastate.studios@gmail.com", note: "luastate.studios@gmail.com" }
  ]
};
