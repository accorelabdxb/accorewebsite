# Quick Start: Add Your GIF to Hero Section

## ✅ What's Already Done

The code is already set up and ready! Your GIF will appear in the hero section on the right side (desktop only).

## 🚀 3 Simple Steps

### 1. Add Your GIF File

Place your GIF in the `/assets` folder with the filename:

```
/assets/hero-animation.gif
```

### 2. That's It!

If you named it `hero-animation.gif`, you're done! The website will automatically load and display it.

### 3. (Optional) Use a Different Filename

If your GIF has a different name:

1. Open `/components/pages/Home.tsx`
2. Find line 13
3. Change `hero-animation.gif` to your filename:
   ```tsx
   import heroGif from "../../assets/your-filename.gif";
   ```

## 📁 File Structure

```
/assets/
  └── hero-animation.gif  ← Place your GIF here

/components/pages/
  └── Home.tsx  ← Already updated to use the GIF
```

## 🎨 What You'll See

- **Desktop**: Text on left, your animated GIF on right
- **Mobile/Tablet**: Text only (GIF hidden for performance)
- **Style**: Square format with subtle border decoration
- **Animation**: Smooth fade-in effect

## 🔧 Need Help?

- See `/assets/README.md` for detailed instructions
- See `/assets/PLACEMENT-OPTIONS.md` for different layout options
- The GIF code is around lines 170-195 in `/components/pages/Home.tsx`

## 💡 Tips

- Keep GIF under 5MB for best performance
- Recommended size: 800x800px to 1200x1200px
- Optimize your GIF using tools like ezgif.com

## ⚠️ Important

Make sure your GIF filename matches the import statement:

- Default: `hero-animation.gif`
- Or update the import to match your filename

---

That's it! Just drop your GIF in the `/assets` folder and refresh the page! 🎉