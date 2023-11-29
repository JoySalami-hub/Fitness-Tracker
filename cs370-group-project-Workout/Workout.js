document.addEventListener("DOMContentLoaded", function () {
    const slideInBar = document.getElementById("slide-in-bar");
    const videoContainer = document.getElementById("video-container");

    // Toggle slide-in bar visibility
    function toggleSlideInBar() {
      slideInBar.style.right = slideInBar.style.right === "0%" ? "-30%" : "0%";
    }

    // Populate workout options (replace with your own data)
    function populateWorkouts() {
      const workoutOptions = ["Cardio", "Strength", "Yoga", "HIIT"];

      workoutOptions.forEach((workout) => {
        const option = document.createElement("div");
        option.textContent = workout;
        // Add click event listener to load videos based on selected workout
        option.addEventListener("click", () => loadVideos(workout));
        slideInBar.appendChild(option);
      });
    }

    // Load videos based on selected workout
    function loadVideos(workout) {
      const workoutVideos = videoURLs[workout];

      if (workoutVideos && workoutVideos.length > 0) {
        // Display the list of videos as buttons
        videoContainer.innerHTML = `<p>Available videos for ${workout}:</p>`;
        workoutVideos.forEach((videoData) => {
          const { videoURL, videoName } = videoData;
          const videoButton = document.createElement("button");
          videoButton.classList.add("video-button");
          videoButton.textContent = videoName;
          videoButton.addEventListener("click", () => playVideo(videoURL));
          videoContainer.appendChild(videoButton);
        });
      } else {
        videoContainer.innerHTML = `<p>No videos available for ${workout}.</p>`;
      }
    }

    // Function to play the selected video
    window.playVideo = function (videoURL) {
      videoContainer.innerHTML = `<iframe width="100%" height="100%" src="${videoURL}" frameborder="0" allowfullscreen></iframe>`;
    };

    // Initialize
    populateWorkouts();

    // Toggle slide-in bar on button click (you can replace this with your own trigger)
    const toggleButton = document.createElement("button");
    toggleButton.textContent = "Toggle Workouts";
    toggleButton.id = "toggleButton";
    toggleButton.addEventListener("click", toggleSlideInBar);
    document.body.appendChild(toggleButton);

    const videoURLs = {
      Cardio: [
        { videoURL: "https://www.youtube.com/embed/-iTYIyH4gWo?si=aBVmxuIz_td4COKm", videoName: "Cardio Video 1" },
        { videoURL: "https://www.youtube.com/embed/sbnacx8leS8?si=n4qYEaK7fEeD7HTI", videoName: "Cardio Video 2" },
        // Add more cardio videos as needed
      ],
      Strength: [
        { videoURL: "https://www.youtube.com/embed/your_strength_video_id_1", videoName: "Strength Video 1" },
        { videoURL: "https://www.youtube.com/embed/your_strength_video_id_2", videoName: "Strength Video 2" },
        // Add more strength videos as needed
      ],
      Yoga: [
        { videoURL: "https://www.youtube.com/embed/your_yoga_video_id_1", videoName: "Yoga Video 1" },
        { videoURL: "https://www.youtube.com/embed/your_yoga_video_id_2", videoName: "Yoga Video 2" },
        // Add more yoga videos as needed
      ],
      HIIT: [
        { videoURL: "https://www.youtube.com/embed/your_hiit_video_id_1", videoName: "HIIT Video 1" },
        { videoURL: "https://www.youtube.com/embed/your_hiit_video_id_2", videoName: "HIIT Video 2" },
        // Add more HIIT videos as needed
      ],
    };
  });