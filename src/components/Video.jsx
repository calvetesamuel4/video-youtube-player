function Video({ video, titulo }) {
  return (
    <>
      <div className="video-container">
        <video controls>
          <source src={video} type="video/mp4" />
        </video>
      </div>

      <div className="video-info">
        <h2>{titulo}</h2>
      </div>
    </>
  );
}

export default Video;