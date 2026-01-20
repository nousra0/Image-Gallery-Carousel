# Image Gallery Carousel

A beautiful, modern image gallery carousel built with HTML, CSS, and JavaScript using Bootstrap 5.

## Features

- **Automatic Slideshow**: Auto-rotating carousel with customizable interval
- **Thumbnail Navigation**: Click on thumbnails to jump to any image
- **Play/Pause Control**: Start or stop the automatic slideshow
- **Fullscreen Mode**: View images in fullscreen for better viewing experience
- **Keyboard Navigation**: 
  - Arrow keys (← →) to navigate
  - Spacebar to play/pause
  - F key to toggle fullscreen
- **Touch Swipe Support**: Swipe left/right on mobile devices
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade transitions and hover effects

## How to Use

1. Open `index.html` in your web browser
2. The carousel will automatically start rotating through images
3. Use the navigation arrows or click on thumbnails to navigate
4. Click "Pause" to stop the automatic slideshow
5. Click "Fullscreen" to view images in fullscreen mode

## Customization

### Adding Your Own Images

Replace the image URLs in `index.html`:

1. **Main Carousel Images** (lines ~30-60): Replace the `src` attributes in the `.carousel-item` elements
2. **Thumbnail Images** (lines ~70-90): Replace the `src` attributes in the `.thumbnail-item` elements

### Changing Slide Interval

In `script.js`, modify the interval value (in milliseconds):

```javascript
const carouselInstance = new bootstrap.Carousel(carousel, {
    interval: 3000,  // Change this value (3000 = 3 seconds)
    wrap: true,
    pause: 'hover'
});
```

### Styling

Customize colors, sizes, and effects in `styles.css`:
- Background gradient: Modify the `body` background property
- Carousel height: Adjust `.carousel-item img` height
- Colors: Change the primary color scheme throughout the CSS

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **Bootstrap 5.3.2**: For carousel component and responsive grid
- **Bootstrap Icons**: For control button icons
- **Vanilla JavaScript**: For custom functionality
- **CSS3**: For custom styling and animations

## License

Free to use and modify for personal and commercial projects.
