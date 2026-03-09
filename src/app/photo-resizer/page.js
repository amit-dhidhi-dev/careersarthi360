'use client';
import { useState, useRef } from 'react';
import { useStore } from '@/lib/store';
import { Image as ImageIcon, Download, Maximize, Move, RefreshCw, Scissors } from 'lucide-react';

export default function PhotoResizerPage() {
    const { language } = useStore();
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [resizedImage, setResizedImage] = useState(null);
    const [dimensions, setDimensions] = useState({ width: 350, height: 450 }); // Standard passport size ratio
    const [quality, setQuality] = useState(0.8);
    const [targetSizeKb, setTargetSizeKb] = useState(50);
    const canvasRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onload = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const resizeImage = () => {
        if (!preview) return;
        const img = new Image();
        img.src = preview;
        img.onload = () => {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            canvas.width = dimensions.width;
            canvas.height = dimensions.height;
            ctx.drawImage(img, 0, 0, dimensions.width, dimensions.height);

            // Initial resize with set quality
            let dataUrl = canvas.toDataURL('image/jpeg', quality);

            // More advanced size targeting could go here, but for now we use quality slider
            setResizedImage(dataUrl);
        };
    };

    const downloadImage = () => {
        const link = document.createElement('a');
        link.download = `resized_photo_${Date.now()}.jpg`;
        link.href = resizedImage;
        link.click();
    };

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #4527A0, #5E35B1)', padding: '40px 0', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 8 }}>
                        🖼️ {language === 'hi' ? 'फोटो रिसाइज़र' : 'Photo Resizer'}
                    </h1>
                    <p style={{ opacity: 0.85 }}>
                        {language === 'hi' ? 'सरकारी फॉर्म के लिए फोटो का साइज़ और डाइमेंशन बदलें' : 'Adjust photo size and dimensions for government forms'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 800, padding: '40px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24 }}>
                    <div className="flex-col" style={{ gap: 20 }}>
                        <div className="card"><div className="card-body" style={{ padding: 40, textAlign: 'center', border: '2px dashed var(--border-light)', background: 'var(--bg-primary)' }}>
                            {!preview ? (
                                <>
                                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                        <ImageIcon size={32} color="var(--primary)" />
                                    </div>
                                    <h3>{language === 'hi' ? 'फोटो अपलोड करें' : 'Upload Photo'}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 20 }}>JPG, PNG allowed. Max 5MB.</p>
                                    <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} id="photo-upload" />
                                    <label htmlFor="photo-upload" className="btn btn-primary" style={{ cursor: 'pointer' }}>
                                        {language === 'hi' ? 'फाइल चुनें' : 'Choose File'}
                                    </label>
                                </>
                            ) : (
                                <div style={{ position: 'relative' }}>
                                    <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 'var(--radius-md)' }} />
                                    <button className="btn btn-sm btn-outline" style={{ position: 'absolute', top: 10, right: 10, background: 'white' }} onClick={() => { setImage(null); setPreview(null); setResizedImage(null); }}>
                                        <RefreshCw size={14} /> {language === 'hi' ? 'बदलें' : 'Change'}
                                    </button>
                                </div>
                            )}
                        </div></div>

                        {resizedImage && (
                            <div className="card"><div className="card-body" style={{ textAlign: 'center' }}>
                                <h3>{language === 'hi' ? 'तैयार फोटो' : 'Resized Result'}</h3>
                                <img src={resizedImage} alt="Resized" style={{ width: dimensions.width / 2, height: dimensions.height / 2, margin: '20px auto', border: '1px solid var(--border-light)' }} />
                                <button className="btn btn-secondary btn-lg" onClick={downloadImage}>
                                    <Download size={18} /> {language === 'hi' ? 'डाउनलोड करें' : 'Download Photo'}
                                </button>
                            </div></div>
                        )}
                    </div>

                    <aside>
                        <div className="card"><div className="card-body">
                            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>⚙️ {language === 'hi' ? 'सेटिंग्स' : 'Settings'}</h4>

                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>{language === 'hi' ? 'चौड़ाई (Pixel)' : 'Width (px)'}</label>
                                <input type="number" className="input" value={dimensions.width} onChange={e => setDimensions(d => ({ ...d, width: parseInt(e.target.value) }))} />
                            </div>

                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>{language === 'hi' ? 'ऊंचाई (Pixel)' : 'Height (px)'}</label>
                                <input type="number" className="input" value={dimensions.height} onChange={e => setDimensions(d => ({ ...d, height: parseInt(e.target.value) }))} />
                            </div>

                            <div style={{ marginBottom: 20 }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>{language === 'hi' ? 'क्वालिटी (Size control)' : 'Quality (Size control)'}</label>
                                <input type="range" min="0.1" max="1" step="0.1" value={quality} onChange={e => setQuality(parseFloat(e.target.value))} style={{ width: '100%' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                    <span>Small</span>
                                    <span>High Qual</span>
                                </div>
                            </div>

                            <button className="btn btn-primary" style={{ width: '100%' }} onClick={resizeImage} disabled={!preview}>
                                <Scissors size={16} /> {language === 'hi' ? 'रिसाइज़ करें' : 'Resize Now'}
                            </button>
                        </div></div>

                        <div className="card" style={{ marginTop: 20 }}><div className="card-body">
                            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>📏 Standard Sizes</h4>
                            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                <div style={{ cursor: 'pointer', padding: '6px 8px', background: 'var(--bg-primary)', borderRadius: 4 }} onClick={() => setDimensions({ width: 350, height: 450 })}>
                                    <strong>Passport:</strong> 350x450 px
                                </div>
                                <div style={{ cursor: 'pointer', padding: '6px 8px', background: 'var(--bg-primary)', borderRadius: 4 }} onClick={() => setDimensions({ width: 500, height: 200 })}>
                                    <strong>Signature:</strong> 500x200 px
                                </div>
                                <div style={{ cursor: 'pointer', padding: '6px 8px', background: 'var(--bg-primary)', borderRadius: 4 }} onClick={() => setDimensions({ width: 600, height: 600 })}>
                                    <strong>Postcard:</strong> 600x600 px
                                </div>
                            </div>
                        </div></div>
                    </aside>
                </div>
            </div>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
    );
}
