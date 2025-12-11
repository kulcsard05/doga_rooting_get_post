import React from 'react';
import { useState } from 'react';

const Post = () => {
    const [name, setName] = useState('');

    const Postbeallit = async () => {
        const postData = {
            name: name, 
        };

        try {
            const response = await fetch('https://localhost:7242/api/Customers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', 
                },
                body: JSON.stringify(postData), 
            });



            const result = await response.json(); 
            console.log('Sikeres küldés:', result); 
        } catch (error) {
            console.error('Hiba az adatküldés során:', error); 
        }
    };

    return (
        <div className="post">
            <input
                type="text" 
                placeholder="Írd be a neved"
                value={name} 
                onChange={(e) => setName(e.target.value)} 
            />
            <button onClick={Postbeallit}>Küldés</button>
        </div>
    );
};

export default Post;