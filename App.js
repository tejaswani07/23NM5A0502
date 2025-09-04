// src/App.js
import React, { useState } from 'react';
import axios from 'axios';

function App() {
    const [originalUrl, setOriginalUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await axios.post('https:                                                   
            setShortUrl(response.data.result.full_short_link);
        } catch (error) {
            setError('//api.shrtco.de/v2/shorten', { url: originalUrl });
            setShortUrl(response.data.result.full_short_link);
        } catch (error) {
            setError('Failed to shorten URL');
        }
    };

    return (
        <div>
            <h1>URL Shortener</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={originalUrl} onChange={(e) => setOriginalUrl(e.target.value)} placeholder="Enter URL" />
                <button type="submit">Shorten</button>
            </form>
            {shortUrl && (
                <p>
                    Short URL: <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
                </p>
            )}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default App;
