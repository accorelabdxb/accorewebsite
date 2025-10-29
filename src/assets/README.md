# Assets Directory

This directory contains local images, GIFs, and other media assets for the Accore Lab website.

## How to Add Your GIF

### Step 1: Add Your GIF File
1. Place your GIF file in this `/assets` directory
2. **Name your file**: `hero-animation.gif` 
   - OR update the import in `/components/pages/Home.tsx` to match your filename

### Step 2: The Code is Already Set Up!
The Home.tsx component has been updated to import and display your GIF:
- The import statement is at the top of the file
- The GIF displays in the hero section on the right side (desktop only)

### File Name Options

**Option A: Use the default name (Easiest)**
- Name your GIF: `hero-animation.gif`
- No code changes needed!

**Option B: Use your own filename**
- Place your GIF with any name (e.g., `my-cool-animation.gif`)
- Update line 13 in `/components/pages/Home.tsx`:
  ```tsx
  import heroGif from "../../assets/my-cool-animation.gif";
  ```

## Supported File Formats
- `.gif` - Animated GIFs
- `.png` - PNG images
- `.jpg` / `.jpeg` - JPEG images
- `.svg` - SVG graphics
- `.webp` - WebP images

## Tips
- Keep file sizes reasonable (under 5MB for GIFs)
- Optimize GIFs before uploading for better performance
- Use tools like ezgif.com or gifsicle to compress large GIFs

## Current Layout
The GIF appears in the hero section:
- **Position**: Right side of the hero section
- **Visibility**: Desktop only (hidden on mobile/tablet)
- **Style**: Square aspect ratio with border decoration
- **Animation**: Fades in with motion animation

## Need to Change the Position?
Edit `/components/pages/Home.tsx` around line 170-195 to modify:
- Size and aspect ratio
- Border styling
- Position and layout
- Mobile visibility
