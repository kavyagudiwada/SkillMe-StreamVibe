Trailer Video Placeholder
=========================

Place your trailer video file here as:

  trailer.mp4

Full path: public/videos/trailer.mp4

The StreamVibe app plays this local file in the trailer modal (Hero "Watch Now"
and the featured video area) using the native HTML5 video element:

  <video controls>
    <source src="/videos/trailer.mp4" type="video/mp4" />
  </video>

Until trailer.mp4 is added, the player shows a friendly placeholder message with
these instructions instead of pretending the video is playable.
