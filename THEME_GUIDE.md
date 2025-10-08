# Theme System Documentation

## 🎨 Cara Kerja Theme System (CSS-Based)

Sistem theme menggunakan **CSS files terpisah** untuk setiap style theme. Ketika Anda switch theme, aplikasi akan:
1. Hapus stylesheet theme lama
2. Inject stylesheet theme baru ke DOM
3. Browser otomatis apply CSS variables baru

### 2 Level Customization:

1. **Color Theme (Style)**: Vercel / Claude / Supabase / Twitter / Violet / Sunset
   - File CSS di: `public/themes/*.css`
   - Setiap file berisi `:root` (light mode) dan `.dark` (dark mode)

2. **Brightness Mode**: Light / Dark / System
   - Toggle antara light dan dark variant dari theme yang dipilih
   - Managed by `next-themes` library

## 📁 Struktur File

```
public/themes/
  ├── vercel.css         # Vercel style (black & white, minimalist)
  ├── claude.css         # Claude style (warm orange tones)
  ├── supabase.css       # Supabase style (green/emerald colors)
  ├── twitter.css        # Twitter style (blue theme)
  ├── violet-bloom.css   # Violet style (purple/violet tones)
  └── sunset-horizon.css # Sunset style (warm pink/rose tones)
```

Setiap CSS file memiliki struktur:

```css
:root {
  /* Light mode variables */
  --background: oklch(...);
  --foreground: oklch(...);
  --primary: oklch(...);
  /* ... dll */
}

.dark {
  /* Dark mode variables */
  --background: oklch(...);
  --foreground: oklch(...);
  --primary: oklch(...);
  /* ... dll */
}
```

## ✏️ Cara Mengedit Theme

### Untuk mengubah warna atau style:

1. **Buka file CSS** di `public/themes/` (misalnya `vercel.css`)
2. **Edit CSS variables** yang Anda inginkan
3. **Simpan file**
4. **Refresh browser** - perubahan langsung terlihat!

### Contoh: Mengubah primary color di Vercel theme

Edit `public/themes/vercel.css`:

```css
:root {
  --primary: oklch(0.5 0.2 250); /* Ubah ke biru */
  /* ... */
}

.dark {
  --primary: oklch(0.7 0.2 250); /* Biru lebih terang di dark mode */
  /* ... */
}
```

## 🎯 CSS Variables yang Tersedia

### Colors
- `--background`, `--foreground`
- `--card`, `--card-foreground`
- `--popover`, `--popover-foreground`
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`
- `--border`, `--input`, `--ring`
- `--chart-1` sampai `--chart-5`

### Sidebar
- `--sidebar`, `--sidebar-foreground`
- `--sidebar-primary`, `--sidebar-primary-foreground`
- `--sidebar-accent`, `--sidebar-accent-foreground`
- `--sidebar-border`, `--sidebar-ring`

### Typography
- `--font-sans`, `--font-mono`, `--font-serif`
- `--tracking-normal`, `--spacing`

### Spacing & Effects
- `--radius`
- `--shadow`, `--shadow-*`, `--shadow-opacity`

## 🔧 Menambah Theme Baru

### 1. Buat File CSS

Copy salah satu theme existing:
```bash
cp public/themes/vercel.css public/themes/mytheme.css
```

### 2. Edit CSS Variables

Buka `public/themes/mytheme.css` dan sesuaikan warna/style:
```css
:root {
  /* Light mode - edit semua variables sesuai keinginan */
  --background: oklch(0.98 0 0);
  --primary: oklch(0.6 0.2 270); /* Purple */
  /* ... */
}

.dark {
  /* Dark mode */
  --background: oklch(0.15 0 0);
  --primary: oklch(0.7 0.2 270); /* Lighter purple */
  /* ... */
}
```

### 3. Update Hook

Edit `lib/hooks/use-color-theme.tsx`:
```typescript
export type ColorTheme = "vercel" | "claude" | "supabase" | "twitter" | "mytheme";
```

### 4. Update Switcher

Edit `components/color-theme-switcher.tsx`:
```typescript
const themeLabels: Record<ColorTheme, string> = {
  vercel: "Vercel",
  claude: "Claude",
  supabase: "Supabase",
  twitter: "Twitter",
  mytheme: "My Theme", // Add this
};

const themeColors: Record<ColorTheme, string> = {
  vercel: "bg-black",
  claude: "bg-orange-500",
  supabase: "bg-emerald-500",
  twitter: "bg-blue-500",
  mytheme: "bg-purple-500", // Add this
};
```

### 5. Test!

Refresh browser dan pilih theme baru Anda dari dropdown!

## 💡 Tips

- **OKLCH format** memberikan color consistency yang lebih baik
- Setiap theme HARUS punya `:root` (light) dan `.dark` sections
- Test theme di light & dark mode untuk memastikan kontras yang baik
- CSS files di `public/themes/` di-serve sebagai static assets
- Perubahan di CSS langsung terlihat setelah refresh (no rebuild needed)

## 🚀 Keuntungan Sistem Ini

✅ **Super Simple** - Edit CSS langsung, no JSON parsing  
✅ **Fast Loading** - Browser native CSS, no JS overhead untuk apply variables  
✅ **Easy Debug** - Lihat CSS di DevTools seperti biasa  
✅ **No Rebuild** - Edit CSS, refresh browser, done!  
✅ **Dark Mode Works** - Otomatis via `.dark` class dari next-themes  
✅ **Persistent** - Theme preference tersimpan di localStorage  

## 🎪 Theme Preview

- **Vercel**: Minimalist black & white, modern Geist fonts
- **Claude**: Warm orange tones, comfortable reading
- **Supabase**: Fresh green/emerald colors, energetic feel  
- **Twitter**: Classic blue theme, familiar and friendly

---

Happy theming! 🎨
