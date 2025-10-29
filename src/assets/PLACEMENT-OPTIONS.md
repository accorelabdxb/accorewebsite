# GIF Placement Options

Here are different ways to position your GIF in the hero section:

## Current Setup: Two-Column Layout (Side by Side)
✅ **Already implemented** - Text on left, GIF on right

---

## Alternative Option 1: Full-Width Background GIF

Replace the hero section background with your GIF:

```tsx
{/* Hero Section */}
<section className="min-h-screen flex items-center relative overflow-hidden pt-20">
  {/* GIF Background */}
  <div className="absolute inset-0 opacity-20">
    <img
      src={heroGif}
      alt="Background Animation"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/60" /> {/* Dark overlay */}
  </div>

  {/* Content on top */}
  <div className="relative max-w-[1600px] mx-auto px-8 lg:px-16 w-full">
    {/* Your text content here */}
  </div>
</section>
```

---

## Alternative Option 2: Centered Below Text

Show GIF centered below the headline:

```tsx
<div className="space-y-12">
  {/* Text content */}
  <h1>Your Headline</h1>
  <p>Your description</p>
  
  {/* GIF centered */}
  <motion.div className="max-w-2xl mx-auto">
    <img
      src={heroGif}
      alt="Hero Animation"
      className="w-full h-auto rounded-lg"
    />
  </motion.div>
  
  {/* Buttons */}
</div>
```

---

## Alternative Option 3: Floating/Absolute Positioned

Position the GIF anywhere on the screen:

```tsx
{/* Floating GIF - top right */}
<motion.div className="absolute top-32 right-16 w-96 h-96 opacity-30">
  <img
    src={heroGif}
    alt="Floating Animation"
    className="w-full h-full object-contain"
  />
</motion.div>
```

---

## Alternative Option 4: Small Accent GIF

Use as a small decorative element:

```tsx
{/* Small GIF next to headline */}
<div className="flex items-center gap-8">
  <h1>Your Headline</h1>
  <img
    src={heroGif}
    alt="Icon Animation"
    className="w-24 h-24 object-contain"
  />
</div>
```

---

## Style Variations

### Remove the border:
```tsx
<div className="relative w-full h-full overflow-hidden">
  <img src={heroGif} alt="Hero Animation" className="w-full h-full object-cover" />
</div>
```

### Make it circular:
```tsx
<div className="relative w-full h-full overflow-hidden rounded-full">
  <img src={heroGif} alt="Hero Animation" className="w-full h-full object-cover" />
</div>
```

### Add glow effect:
```tsx
<div className="relative w-full h-full overflow-hidden shadow-2xl shadow-blue-600/50">
  <img src={heroGif} alt="Hero Animation" className="w-full h-full object-cover" />
</div>
```

### Make it smaller/larger:
```tsx
{/* Smaller */}
<div className="relative w-64 h-64">
  <img src={heroGif} alt="Hero Animation" className="w-full h-full object-cover" />
</div>

{/* Larger */}
<div className="relative w-full aspect-video">
  <img src={heroGif} alt="Hero Animation" className="w-full h-full object-cover" />
</div>
```

---

## To Change Layout

Edit `/components/pages/Home.tsx` and replace the hero section with your preferred option from above!
