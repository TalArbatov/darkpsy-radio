set("log.stdout", true)

radio =
  playlist(
    "/config/playlist.m3u"
  )

radio = fallback(track_sensitive=false, [radio])
radio = mksafe(radio)

output.icecast(
  %mp3(bitrate=192, stereo=true),
  host="icecast",
  port=8001,
  password="hackme-source",
  mount="/radio.mp3",
  name="My Radio MVP",
  description="Local Arch MVP",
  genre="Electronic",
  radio
)
