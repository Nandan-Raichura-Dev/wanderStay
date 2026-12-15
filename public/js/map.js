    mapboxgl.accessToken = mapToken;

    const hasCoords = listing.geometry && listing.geometry.coordinates && listing.geometry.coordinates.length === 2;

    const coords = hasCoords ? listing.geometry.coordinates : [77.2090, 28.6139]; // fallback: Delhi
      
    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: coords,   // [longitude, latitude]
        zoom: hasCoords ? 9 : 3
    });

        if (hasCoords) {
    new mapboxgl.Marker({ color: "red" })
        .setLngLat(coords)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`<h6>${listing.location}</h6><p>Exact location after booking</p>`))
        .addTo(map);
}

