import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  Image as ImageIcon, 
  Film, 
  Calendar as CalendarIcon, 
  Menu, 
  X, 
  Copy, 
  Check, 
  Upload, 
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Clock,
  Plus,
  Trash2
} from 'lucide-react';

// Menginjeksi font dan custom utilities untuk tema terang yang clean dan elegan
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Poppins:wght@400;500;600;700;800&display=swap');

  :root {
    --light-bg: #f8fafc;
    --light-card: #ffffff;
    --gold-start: #d97706; /* amber-600 */
    --gold-end: #f59e0b;   /* amber-500 */
    --gold-text: #b45309;  /* amber-700 for better legibility on light bg */
  }

  body {
    background-color: var(--light-bg);
    color: #1e293b; /* slate-800 */
    font-family: 'Inter', sans-serif;
  }

  h1, h2, h3, h4, h5, .font-serif {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
  }

  .text-gold-gradient {
    background: linear-gradient(to right, var(--gold-start), var(--gold-end));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .bg-gold-gradient {
    background: linear-gradient(to right, #fbbf24, #f59e0b); /* amber-400 to amber-500 */
  }

  .clean-shadow {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  }
  
  .clean-shadow-hover:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04);
  }

  .glass-panel {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid #e2e8f0; /* slate-200 */
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--light-bg);
  }
  ::-webkit-scrollbar-thumb {
    background: #cbd5e1; /* slate-300 */
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #94a3b8; /* slate-400 */
  }
`;

const Card = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick}
    className={`glass-panel rounded-2xl p-6 transition-all duration-300 clean-shadow ${onClick ? 'cursor-pointer clean-shadow-hover hover:-translate-y-1' : ''} ${className}`}
  >
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = '', disabled, type = 'button' }) => {
  const baseStyle = "px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-gold-gradient text-amber-950 hover:shadow-lg hover:brightness-105",
    outline: "border-2 border-amber-500 text-amber-700 hover:bg-amber-50",
    ghost: "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Input = ({ label, type = 'text', placeholder, value, onChange, className = '' }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label className="text-sm font-medium text-slate-700 ml-1">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all placeholder-slate-400 shadow-sm"
    />
  </div>
);

const TextArea = ({ label, placeholder, value, onChange, rows = 4, className = '' }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label className="text-sm font-medium text-slate-700 ml-1">{label}</label>
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all placeholder-slate-400 shadow-sm resize-none"
    />
  </div>
);

const SelectCard = ({ title, options, selected, onSelect, columns = 3 }) => (
  <div className="flex flex-col gap-3">
    <label className="text-sm font-medium text-slate-700 ml-1">{title}</label>
    <div className={`grid grid-cols-2 md:grid-cols-${columns} gap-3`}>
      {options.map(opt => (
        <div
          key={opt.value || opt}
          onClick={() => onSelect(opt.value || opt)}
          className={`cursor-pointer border rounded-xl p-3 text-center transition-all text-sm font-medium shadow-sm
            ${selected === (opt.value || opt) 
              ? 'border-amber-500 bg-amber-50 text-amber-700' 
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'}`}
        >
          {opt.label || opt}
        </div>
      ))}
    </div>
  </div>
);

const Toggle = ({ label, leftOption, rightOption, value, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-slate-700 ml-1">{label}</label>
    <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200 w-max shadow-inner">
      <button
        onClick={() => onChange(leftOption)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${value === leftOption ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
      >
        {leftOption}
      </button>
      <button
        onClick={() => onChange(rightOption)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${value === rightOption ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
      >
        {rightOption}
      </button>
    </div>
  </div>
);

const CopyBox = ({ content }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!content) return null;

  return (
    <div className="mt-6 relative animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="absolute -top-3 left-4 bg-white px-3 py-0.5 text-xs text-amber-600 font-bold border border-amber-200 rounded-full z-10 shadow-sm">Hasil Generate</div>
      <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5 pt-7 text-slate-800 whitespace-pre-wrap font-mono text-sm leading-relaxed shadow-sm">
        {content}
      </div>
      <Button 
        variant="outline" 
        size="sm" 
        className="absolute top-4 right-4 py-1.5 px-3 text-xs rounded-lg bg-white"
        onClick={handleCopy}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Tersalin!' : 'Copy Text'}
      </Button>
    </div>
  );
};

const FileUpload = ({ label, onFileChange }) => {
  const [fileName, setFileName] = useState('');
  
  const handleChange = (e) => {
    const file = e.target.files[0];
    const name = file?.name || '';
    setFileName(name);
    if (onFileChange) onFileChange(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-700 ml-1">{label}</label>
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-amber-400 bg-slate-50 hover:bg-amber-50/30 transition-all">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Upload className="w-8 h-8 mb-2 text-slate-400" />
          <p className="text-sm text-slate-500 font-medium text-center px-4 truncate w-full">
            {fileName ? <span className="text-amber-600">{fileName}</span> : "Klik untuk upload gambar"}
          </p>
        </div>
        <input type="file" className="hidden" onChange={handleChange} accept="image/*" />
      </label>
    </div>
  );
}

const HomeView = ({ navigate }) => {
  const stats = [
    { label: 'Total Konten Dibuat', value: '1,284', icon: <Sparkles className="text-amber-600" /> },
    { label: 'Waktu Dihemat', value: '42 Jam', icon: <Clock className="text-amber-600" /> },
    { label: 'Platform Aktif', value: '5', icon: <LayoutDashboard className="text-amber-600" /> }
  ];

  const tools = [
    { id: 'blog', title: 'Blog Generator', desc: 'Buat artikel terstruktur dengan hook dan CTA', icon: <PenTool size={28} /> },
    { id: 'image', title: 'Image Prompt', desc: 'Hasilkan prompt foto produk kualitas studio', icon: <ImageIcon size={28} /> },
    { id: 'video', title: 'Video Script', desc: 'Buat naskah video pendek dengan arahan visual', icon: <Film size={28} /> },
    { id: 'calendar', title: 'Content Calendar', desc: 'Jadwalkan dan kelola postingan Anda', icon: <CalendarIcon size={28} /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-4xl md:text-5xl mb-3 text-slate-900">Selamat Datang, <span className="text-gold-gradient font-semibold">Kreator</span></h1>
        <p className="text-slate-600 text-lg">Pusat kendali premium untuk kebutuhan afiliasi global Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="flex items-center gap-5 border-t-4 border-t-amber-400">
            <div className="p-4 bg-amber-100 rounded-full border border-amber-200">
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 text-sm mb-1 font-medium">{stat.label}</p>
              <p className="text-3xl font-serif text-slate-900 font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="pt-4">
        <h3 className="text-2xl font-serif mb-6 flex items-center gap-2 text-slate-900">
          <Sparkles size={24} className="text-amber-500" /> Akses Cepat
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map(tool => (
            <Card key={tool.id} onClick={() => navigate(tool.id)} className="group flex items-start gap-5 border border-slate-200 hover:border-amber-300">
              <div className="p-4 bg-slate-100 rounded-2xl group-hover:bg-amber-100 text-slate-600 group-hover:text-amber-600 transition-colors">
                {tool.icon}
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2 text-slate-800 group-hover:text-amber-700 transition-colors">{tool.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{tool.desc}</p>
              </div>
              <ChevronRight className="text-slate-400 group-hover:text-amber-500 self-center transition-transform group-hover:translate-x-1" />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const BlogGeneratorView = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [lang, setLang] = useState('Bahasa Indonesia');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = () => {
    if (!title || !desc) return;
    setLoading(true);
    setResult('');
    
    // Simulasi proses AI: Membaca input spesifik pengguna dan meraciknya ke dalam format rekomendasi natural
    setTimeout(() => {
      if (lang === 'Bahasa Indonesia') {
        setResult(`Judul >> Menemukan Kenyamanan Baru dengan ${title}\n\nDeskripsi >> Belakangan ini saya sedang mencari produk yang bisa menyederhanakan keseharian, dan akhirnya memutuskan untuk mencoba ${title}. Menariknya, produk ini benar-benar sesuai dengan ekspektasi: ${desc}. Rasanya menyenangkan menemukan sesuatu yang tidak hanya fungsional, tapi juga terasa pas dan natural untuk rutinitas kita.\n\nKeunggulan >> \n• Sentuhan estetika dan desain ${title} yang terasa dipikirkan dengan sangat matang.\n• Sangat praktis dan membantu mempermudah aktivitas harian tanpa terasa berlebihan.\n• Mengingat fungsinya (${desc.substring(0, 50)}...), material yang digunakan terasa solid dan tahan lama.\n• Memberikan kenyamanan pemakaian yang intuitif sejak hari pertama.\n\nPenutup >> Jika Anda sedang mencari sesuatu yang mirip untuk kebutuhan sehari-hari, ${title} ini mungkin layak masuk daftar pertimbangan. Anda bisa melihat detail visual dan informasi lebih lengkapnya melalui tautan di profil saya.`);
      } else {
        setResult(`Judul >> Discovering a New Level of Comfort with ${title}\n\nDeskripsi >> Lately, I've been looking for ways to simplify my daily routine, and I decided to try out ${title}. Interestingly, it perfectly met my expectations: ${desc}. It's refreshing to find something that isn't just functional, but genuinely fits seamlessly into our lifestyle.\n\nKeunggulan >> \n• The aesthetic and design of ${title} feel incredibly thoughtful and well-crafted.\n• Highly practical, seamlessly blending into daily tasks without being overly complicated.\n• Given its core features (${desc.substring(0, 50)}...), the materials used feel both solid and reassuring.\n• An intuitive user experience that makes sense from the very first use.\n\nPenutup >> If you happen to be looking for something similar for your daily needs, ${title} might be worth exploring. Feel free to check the link in my bio if you'd like a closer look at the details and visuals.`);
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-serif mb-2 text-slate-900 font-bold">Blog Content Generator</h2>
        <p className="text-slate-500">Buat artikel ulasan produk terstruktur dengan cepat.</p>
      </div>

      <Card className="space-y-6">
        <Input label="Judul / Nama Produk" placeholder="Contoh: Smartwatch Series X" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextArea label="Deskripsi Singkat Produk" placeholder="Jelaskan fitur utama atau masalah yang diselesaikan..." value={desc} onChange={(e) => setDesc(e.target.value)} />
        <FileUpload label="Upload Gambar Produk (Opsional untuk referensi)" />
        <Toggle label="Bahasa Output" leftOption="Bahasa Indonesia" rightOption="English" value={lang} onChange={setLang} />
        
        <div className="pt-6 mt-4 border-t border-slate-100">
          <Button onClick={handleGenerate} disabled={loading || !title} className="w-full md:w-auto">
            {loading ? <span className="animate-pulse">Menghasilkan...</span> : <><Sparkles size={18} /> Generate Konten</>}
          </Button>
        </div>
      </Card>

      <CopyBox content={result} />
    </div>
  );
};

const ImagePromptView = () => {
  const [desc, setDesc] = useState('');
  const [style, setStyle] = useState('Studio Photography');
  const [ratio, setRatio] = useState('1:1');
  
  const [useModel, setUseModel] = useState('Tanpa Model');
  const [modelDesc, setModelDesc] = useState('');
  const [modelImage, setModelImage] = useState(null);
  
  const [useTypography, setUseTypography] = useState('Tanpa Teks & Logo');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const styles = ['Studio Photography', 'Natural Outdoor', 'Lifestyle Setting', 'Flat Lay', 'Luxury Premium', 'Minimalist'];
  const ratios = ['1:1', '4:5', '16:9'];

  const handleGenerate = () => {
    if (!desc) return;
    setLoading(true);
    setResult('');
    
    setTimeout(() => {
      const lighting = style === 'Studio Photography' || style === 'Luxury Premium' ? 'dramatic studio lighting, soft box' : 'natural sunlight, soft shadows';
      const extra = style === 'Luxury Premium' ? 'gold accents, dark background, highly detailed, 8k resolution, photorealistic' : 'clean composition, sharp focus, 4k';
      
      let prompt = `A professional product photography of ${desc}.`;
      
      if (useModel === 'Dengan Model') {
        const characterDesc = modelDesc ? modelDesc : 'a character matching the reference image';
        prompt += ` Featuring a model: ${characterDesc}. The model is gracefully interacting with the product in a natural way.`;
        
        if (modelImage) {
          const fakeUrl = `https://img.url/${modelImage.name.replace(/\s+/g, '_')}`;
          prompt = `${fakeUrl} ` + prompt + ` --cref ${fakeUrl} --cw 100`;
        }
      }

      if (useTypography === 'Dengan Teks & Logo') {
        const lowerDesc = desc.toLowerCase();
        let autoText = "PREMIUM EXCLUSIVE";
        let autoLogo = "minimalist and elegant abstract monogram logo";
        
        if (lowerDesc.includes('parfum') || lowerDesc.includes('wangi') || lowerDesc.includes('botol')) {
          autoText = "PURE ESSENCE";
          autoLogo = "delicate aesthetic floral emblem logo";
        } else if (lowerDesc.includes('sepatu') || lowerDesc.includes('sneaker')) {
          autoText = "STEP FORWARD";
          autoLogo = "dynamic and sleek wing motion logo";
        } else if (lowerDesc.includes('jam') || lowerDesc.includes('watch') || lowerDesc.includes('arloji')) {
          autoText = "TIMELESS ELEGANCE";
          autoLogo = "classic luxury crest logo";
        } else if (lowerDesc.includes('skincare') || lowerDesc.includes('krim') || lowerDesc.includes('serum')) {
          autoText = "NATURAL GLOW";
          autoLogo = "minimalist leaf and water drop logo";
        } else if (lowerDesc.includes('baju') || lowerDesc.includes('kaos') || lowerDesc.includes('jaket')) {
          autoText = "URBAN STYLE";
          autoLogo = "modern geometric fashion logo";
        }
        
        prompt += ` Incorporate elegant and modern typography design seamlessly integrated into the composition. The text must exactly read "${autoText}". Also feature a distinct logo design: ${autoLogo}.`;
      }
      
      prompt += ` Style: ${style}. ${lighting}. ${extra}. Cinematic composition. Award winning photography. --ar ${ratio} --v 6.0`;
      
      setResult(prompt);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-serif mb-2 text-slate-900 font-bold">Image Prompt Generator</h2>
        <p className="text-slate-500">Hasilkan prompt Midjourney/DALL-E untuk foto produk visual tinggi.</p>
      </div>

      <Card className="space-y-6">
        <FileUpload label="Upload Foto Produk (Sebagai referensi bentuk)" />
        <TextArea label="Deskripsi Visual Produk" placeholder="Contoh: Botol parfum kaca elegan dengan tutup emas, cairan berwarna amber..." value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} />
        
        <div className="border-t border-slate-100 pt-6 mt-2 space-y-5">
          <Toggle 
            label="Kehadiran Karakter / Model" 
            leftOption="Tanpa Model" 
            rightOption="Dengan Model" 
            value={useModel} 
            onChange={setUseModel} 
          />
          
          {useModel === 'Dengan Model' && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-5 bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-800">Detail Model (Opsional)</h4>
              <FileUpload 
                label="Upload Foto Referensi Model/Wajah" 
                onFileChange={setModelImage} 
              />
              <Input 
                label="Deskripsi Model & Pakaian" 
                placeholder="Contoh: Wanita muda Asia, rambut sebahu, memakai kemeja sutra putih..." 
                value={modelDesc} 
                onChange={(e) => setModelDesc(e.target.value)} 
              />
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 pt-6 mt-2 space-y-5">
          <Toggle 
            label="Tambahkan Teks Singkat & Logo di Gambar" 
            leftOption="Tanpa Teks & Logo" 
            rightOption="Dengan Teks & Logo" 
            value={useTypography} 
            onChange={setUseTypography} 
          />
          
          {useTypography === 'Dengan Teks & Logo' && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300 bg-amber-50/50 p-5 rounded-xl border border-amber-100 flex items-start gap-4 shadow-inner">
              <div className="p-2 bg-amber-100 rounded-lg shrink-0">
                <Sparkles className="text-amber-600" size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-amber-900 mb-1">AI Auto-Typography Aktif</h4>
                <p className="text-xs text-amber-700/80 leading-relaxed pr-2">
                  Tidak perlu repot! Sistem AI akan otomatis membaca "Deskripsi Visual Produk" Anda di atas, lalu menciptakan kalimat promosi singkat (contoh: "PURE ESSENCE") beserta bentuk logo yang estetik dan disatukan langsung ke dalam gambar.
                </p>
              </div>
            </div>
          )}
        </div>
        
        <SelectCard title="Gaya Fotografi" options={styles} selected={style} onSelect={setStyle} columns={3} />
        <SelectCard title="Rasio Gambar (Aspect Ratio)" options={ratios} selected={ratio} onSelect={setRatio} columns={3} />
        
        <div className="pt-6 mt-4 border-t border-slate-100">
          <Button onClick={handleGenerate} disabled={loading || !desc} className="w-full md:w-auto">
            {loading ? <span className="animate-pulse">Menyusun Prompt...</span> : <><Sparkles size={18} /> Generate Prompt</>}
          </Button>
        </div>
      </Card>

      <CopyBox content={result} />
    </div>
  );
};

const VideoScriptView = () => {
  const [desc, setDesc] = useState('');
  const [vidStyle, setVidStyle] = useState('Cinematic');
  const [voStyle, setVoStyle] = useState('Friendly Casual');
  const [voLang, setVoLang] = useState('Bahasa Indonesia');
  const [duration, setDuration] = useState('15 Detik');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const vidStyles = ['Cinematic', 'UGC Style', 'Product Showcase', 'Unboxing Style', 'Lifestyle'];
  const voStyles = ['Energetic Female', 'Calm Male', 'Friendly Casual', 'Professional Narrator', 'No Voice Over'];
  const durations = ['5 Detik', '10 Detik', '15 Detik'];

  const handleGenerate = () => {
    if (!desc) return;
    setLoading(true);
    setResult('');
    
    setTimeout(() => {
      let script = `[VISUAL INSTRUCTIONS]\nStyle: ${vidStyle}\nDuration: ${duration.replace(' Detik', 's')}\nAction: Camera pans smoothly over the product. Focus on texture and premium details. Lighting is dynamic, creating depth and highlighting the product's best angles. Visuals should demonstrate: ${desc}.\n\n`;
      
      if (voStyle !== 'No Voice Over') {
        const dialog = voLang === 'Bahasa Indonesia' 
          ? `"Bosan dengan yang biasa? Saatnya beralih ke standar baru. Desain premium, performa luar biasa. Buktikan sendiri bedanya hari ini!"`
          : `"Tired of the ordinary? It's time to upgrade to a new standard. Premium design, incredible performance. Experience the difference today!"`;
        
        script += `[AUDIO / VOICE OVER]\nVoice Actor: ${voStyle} (${voLang})\nDialog: ${dialog}\nMusic: Upbeat, modern subtle luxury background music.`;
      } else {
        script += `[AUDIO]\nMusic: Trendy, upbeat instrumental suitable for ${vidStyle} aesthetic. Audio synced with dynamic visual cuts.`;
      }

      setResult(script);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-serif mb-2 text-slate-900 font-bold">Video Script Generator</h2>
        <p className="text-slate-500">Buat arahan visual dan naskah Voice Over untuk Reels/TikTok.</p>
      </div>

      <Card className="space-y-6">
        <FileUpload label="Upload Gambar Produk" />
        <TextArea label="Deskripsi Produk & Pesan Utama" placeholder="Contoh: Sepatu lari premium, super ringan, cocok untuk marathon..." value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} />
        
        <SelectCard title="Gaya Visual Video" options={vidStyles} selected={vidStyle} onSelect={setVidStyle} />
        <SelectCard title="Durasi Video" options={durations} selected={duration} onSelect={setDuration} />
        
        <div className="border-t border-slate-100 pt-6 mt-2">
          <SelectCard title="Gaya Voice Over" options={voStyles} selected={voStyle} onSelect={setVoStyle} />
        </div>

        {voStyle !== 'No Voice Over' && (
          <div className="animate-in fade-in duration-300">
            <Toggle label="Bahasa Voice Over" leftOption="Bahasa Indonesia" rightOption="English" value={voLang} onChange={setVoLang} />
          </div>
        )}
        
        <div className="pt-6 mt-4 border-t border-slate-100">
          <Button onClick={handleGenerate} disabled={loading || !desc} className="w-full md:w-auto">
            {loading ? <span className="animate-pulse">Menulis Script...</span> : <><Sparkles size={18} /> Generate Script</>}
          </Button>
        </div>
      </Card>

      <CopyBox content={result} />
    </div>
  );
};

const ContentCalendarView = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  
  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  
  const [events, setEvents] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventPlatform, setNewEventPlatform] = useState('TikTok');
  
  const [eventToDelete, setEventToDelete] = useState(null);

  const platforms = [
    { name: 'TikTok', color: 'bg-slate-900 text-white shadow-sm' },
    { name: 'Instagram', color: 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 text-white shadow-sm' },
    { name: 'Threads', color: 'bg-slate-700 text-white shadow-sm' },
    { name: 'Blog', color: 'bg-blue-600 text-white shadow-sm' },
    { name: 'Pinterest', color: 'bg-red-600 text-white shadow-sm' }
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDayClick = (day) => {
    setSelectedDate(day);
    setNewEventTitle('');
    setNewEventPlatform('TikTok');
    setModalOpen(true);
  };

  const handleSaveEvent = () => {
    if (newEventTitle.trim()) {
      setEvents([...events, { 
        date: selectedDate, 
        month: currentMonth,
        year: currentYear,
        title: newEventTitle, 
        platform: newEventPlatform 
      }]);
      setModalOpen(false);
    }
  };

  const handleDeleteClick = (e, ev) => {
    e.stopPropagation();
    setEventToDelete(ev);
  };

  const handleConfirmDelete = () => {
    setEvents(events.filter(e => e !== eventToDelete));
    setEventToDelete(null);
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="p-2 min-h-[100px] border border-slate-100 bg-slate-50/50"></div>);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dayEvents = events.filter(e => e.date === d && e.month === currentMonth && e.year === currentYear);
    cells.push(
      <div 
        key={`day-${d}`} 
        onClick={() => handleDayClick(d)}
        className="p-2 min-h-[100px] border border-slate-100 bg-white hover:bg-amber-50 cursor-pointer transition-colors relative group"
      >
        <span className="text-slate-600 font-medium text-sm group-hover:text-amber-600">{d}</span>
        <div className="mt-1 space-y-1.5">
          {dayEvents.map((ev, idx) => {
            const pColor = platforms.find(p => p.name === ev.platform)?.color;
            return (
              <div key={idx} className={`text-[10px] font-medium px-2 py-1 rounded flex justify-between items-center group/event ${pColor}`}>
                <span className="truncate pr-1">{ev.title}</span>
                <button
                  onClick={(e) => handleDeleteClick(e, ev)}
                  className="opacity-0 group-hover/event:opacity-100 text-white/60 hover:text-amber-300 transition-colors p-0.5"
                  title="Hapus Jadwal"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            );
          })}
        </div>
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-amber-500 bg-amber-100 rounded p-0.5">
          <Plus size={14} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-serif mb-2 text-slate-900 font-bold">Content Calendar</h2>
          <p className="text-slate-500">Rencanakan jadwal rilis konten afiliasi Anda.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-200">
          <button 
            onClick={handlePrevMonth} 
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
            title="Bulan Sebelumnya"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-xl font-bold text-slate-800 w-40 text-center select-none">
            {monthNames[currentMonth]} {currentYear}
          </h3>
          <button 
            onClick={handleNextMonth} 
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
            title="Bulan Selanjutnya"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <Card className="p-0 overflow-hidden border border-slate-200">
        <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
          {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
            <div key={day} className="py-3 text-center text-sm font-bold text-slate-500">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 border-l border-t border-slate-100 bg-white">
          {cells}
        </div>
      </Card>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-1 transition-colors">
              <X size={20} />
            </button>
            <h3 className="text-xl font-serif font-bold mb-6 text-slate-900">
              Tambah Jadwal: {selectedDate} {monthNames[currentMonth]} {currentYear}
            </h3>
            
            <div className="space-y-5">
              <Input label="Judul Konten" placeholder="Contoh: Unboxing Sepatu..." value={newEventTitle} onChange={(e) => setNewEventTitle(e.target.value)} />
              <SelectCard 
                title="Platform" 
                options={platforms.map(p => p.name)} 
                selected={newEventPlatform} 
                onSelect={setNewEventPlatform} 
                columns={2} 
              />
              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3 mt-2">
                <Button variant="ghost" onClick={() => setModalOpen(false)}>Batal</Button>
                <Button onClick={handleSaveEvent} disabled={!newEventTitle.trim()}>Simpan</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {eventToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-sm shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setEventToDelete(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-1 transition-colors">
              <X size={20} />
            </button>
            <h3 className="text-xl font-serif font-bold mb-2 text-slate-900 text-center">
              Hapus Jadwal?
            </h3>
            <p className="text-slate-500 text-sm text-center mb-6 mt-4">
              Anda akan menghapus jadwal <span className="font-bold text-slate-700">"{eventToDelete.title}"</span>. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="ghost" onClick={() => setEventToDelete(null)}>Batal</Button>
              <Button onClick={handleConfirmDelete}>Ya, Hapus</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'blog', label: 'Blog Generator', icon: <PenTool size={20} /> },
    { id: 'image', label: 'Image Prompt', icon: <ImageIcon size={20} /> },
    { id: 'video', label: 'Video Script', icon: <Film size={20} /> },
    { id: 'calendar', label: 'Content Calendar', icon: <CalendarIcon size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeView navigate={setActiveTab} />;
      case 'blog': return <BlogGeneratorView />;
      case 'image': return <ImagePromptView />;
      case 'video': return <VideoScriptView />;
      case 'calendar': return <ContentCalendarView />;
      default: return <HomeView navigate={setActiveTab} />;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <div className="min-h-screen flex bg-slate-50 overflow-hidden selection:bg-amber-200 selection:text-amber-900 text-slate-800">
        
        <aside className="hidden md:flex flex-col w-72 border-r border-slate-200 bg-white z-20 shadow-sm">
          <div className="p-8 pb-6">
            <h1 className="font-serif text-2xl font-bold flex flex-col">
              <span className="text-slate-400 tracking-wider text-xs uppercase mb-1 font-sans">Toolkit</span>
              <span className="text-slate-900">Affiliate<span className="text-amber-500">Global</span></span>
            </h1>
          </div>
          <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 font-semibold ${
                  activeTab === item.id 
                    ? 'bg-amber-50 border-l-4 border-amber-500 text-amber-700' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 border-l-4 border-transparent'
                }`}
              >
                <span className={activeTab === item.id ? 'text-amber-600' : 'opacity-70'}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-6 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-200 flex items-center justify-center font-serif text-amber-950 font-bold text-lg shadow-sm">
                A
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Pro Member</p>
                <p className="text-xs font-medium text-amber-600">Premium Plan</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 z-30 flex items-center justify-between px-4 shadow-sm">
           <h1 className="font-serif text-xl font-bold text-slate-900">Affiliate<span className="text-amber-500">Global</span></h1>
           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 p-2 hover:bg-slate-100 rounded-lg">
             {isMobileMenuOpen ? <X /> : <Menu />}
           </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 bg-white z-20 flex flex-col animate-in slide-in-from-top-2 border-t border-slate-100">
             <nav className="p-4 space-y-2">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl font-bold ${
                    activeTab === item.id 
                      ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}

        <main className="flex-1 overflow-y-auto pt-20 md:pt-0 relative">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>
          
          <div className="p-4 sm:p-6 md:p-10 lg:p-12 min-h-full relative z-10">
            {renderContent()}
          </div>
        </main>
      </div>
    </>
  );
}