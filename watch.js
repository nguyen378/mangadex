
// 1. Lấy thông tin từ URL
const urlParams = new URLSearchParams(window.location.search);

const movieId = urlParams.get("id");
const filmId = urlParams.get("film");

// 2. Lấy các phần tử HTML
const status = document.getElementById("watch-status");
const player = document.getElementById("movie-player");
const title = document.getElementById("movie-title");
const date = document.getElementById("movie-date");
const overview = document.getElementById("movie-overview");
const credit = document.getElementById("movie-credit");

// 3. Danh sách phim miễn phí có nguồn phát hợp pháp
const films = {
    bbb: {
        title: "Big Buck Bunny",
        date: "2008",
        overview: "Một chú thỏ khổng lồ hiền lành tận hưởng cuộc sống trong khu rừng, cho đến khi ba con vật khác liên tục quấy phá chú.",
        videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0"
    }
};

// 4. Hàm phát phim miễn phí
function loadFreeMovie() {
    const selectedFilm = films[filmId];

    if (!selectedFilm) {
        status.textContent = "Không tìm thấy phim.";
        return;
    }

    title.textContent = selectedFilm.title;
    date.textContent = "Năm phát hành: " + selectedFilm.date;
    overview.textContent = selectedFilm.overview;

    player.src = selectedFilm.videoUrl;

    status.textContent = "Đang phát phim đầy đủ.";

    if (credit) {
        credit.textContent =
            "© 2008 Blender Foundation. Licensed under Creative Commons Attribution 3.0.";
    }
}

// 5. Hàm lấy thông tin phim TMDB
async function loadMovie() {
    try {
        if (!movieId) {
            throw new Error("Không tìm thấy ID phim!");
        }

        status.textContent = "Đang tải phim...";

        const response = await fetch(
            `http://localhost:3000/api/movies/${movieId}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.status_message || data.error || "Lỗi lấy phim");
        }

        // Hiển thị thông tin
        title.textContent = data.title || data.original_title;

        date.textContent = data.release_date
            ? "Ngày phát hành: " + data.release_date
            : "Chưa có ngày phát hành";

        overview.textContent = data.overview || "Chưa có mô tả.";

        // Tìm trailer
        const videos = data.videos?.results || [];

        const trailer = videos.find(video =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.iso_639_1 === "vi"
        ) || videos.find(video =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );

        const link = trailer
            ? `https://www.youtube.com/embed/${trailer.key}`
            : null;

        if (link) {
            player.src = link;
            status.textContent = "Đang phát trailer: " + trailer.name;
        } else {
            player.removeAttribute("src");
            status.textContent = "Phim chưa có trailer.";
        }

        if (credit) {
            credit.textContent = "Thông tin phim: TMDB.";
        }

    } catch (error) {
        status.textContent = "Lỗi: " + error.message;
        console.error(error);
    }
}

// 6. Chọn chức năng theo URL
console.log("Movie ID:", movieId);
console.log("Film ID:", filmId);
if (filmId) {
    loadFreeMovie();
} else if (movieId) {
    loadMovie();
} else {
    status.textContent = "Không tìm thấy phim.";
}
