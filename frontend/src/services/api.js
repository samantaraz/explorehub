const API_URL = "http://localhost:3000";

export async function getVideos() {
    const res = await fetch(`${API_URL}/videos`);
    return await res.json();
}

export async function searchVideos(query) {
    const res = await fetch(`${API_URL}/videos/search/${query}`);
    return await res.json();
}

export async function getProgress(id) {
    const res = await fetch(`${API_URL}/progress/${id}`);
    const data = await res.json();
    return data.time || 0;
}

export async function saveProgress(id, time) {
    await fetch(`${API_URL}/progress`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ videoId: id, time })
    });
}
