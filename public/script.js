// Import necessary modules and get references to HTML elements
let videoList = document.getElementById('video-list');
let videoPlayer = document.getElementById('video-player');
let searchInput = document.getElementById('search-input');
let searchButton = document.getElementById('search-button');

// Define an array of video objects
let videos = [
    { id: 1, title: 'Video 1', thumbnail: 'https://via.placeholder.com/150', url: 'https://www.youtube.com/embed VIDEO_ID_1' },
    { id: 2, title: 'Video 2', thumbnail: 'https://via.placeholder.com/150', url: 'https://www.youtube.com/embed/VIDEO_ID_2' },
    { id: 3, title: 'Video 3', thumbnail: 'https://via.placeholder.com/150', url: 'https://www.youtube.com/embed/VIDEO_ID_3' },
];

// Function to render the video list
function renderVideoList() {
    // Clear the video list
    videoList.innerHTML = '';
    
    // Loop through each video and create a list item
    videos.forEach((video) => {
        let listItem = document.createElement('li');
        listItem.innerHTML = `
            <img src="${video.thumbnail}" alt="${video.title}">
            <h3>${video.title}</h3>
        `;
        listItem.addEventListener('click', () => {
            // Play the video when the list item is clicked
            playVideo(video);
        });
        videoList.appendChild(listItem);
    });
}

// Function to play a video
function playVideo(video) {
    // Set the video player source
    videoPlayer.src = video.url;
    
    // Set the video title
    document.getElementById('video-title').innerHTML = video.title;
}

// Function to search for videos
function searchVideos() {
    // Get the search input value
    let searchValue = searchInput.value.toLowerCase();
    
    // Filter the videos based on the search value
    let filteredVideos = videos.filter((video) => {
        return video.title.toLowerCase().includes(searchValue);
    });
    
    // Render the filtered video list
    videos = filteredVideos;
    renderVideoList();
}

// Add event listener to the search button
searchButton.addEventListener('click', searchVideos);

// Render the initial video list
renderVideoList();

// Play the first video by default
playVideo(videos[0]);