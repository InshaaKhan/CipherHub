// // src/components/EncryptForm.jsx
// import React, { useState } from 'react';
// // import { motion } from 'framer-motion';

// const EncryptForm = ({ onEncrypt }) => {
//   const [text, setText] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (text.trim() !== '') {
//       onEncrypt(text);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="p-4 bg-white shadow rounded-xl"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       <input
//         type="text"
//         placeholder="Enter text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         className="border rounded p-2 w-full mb-2"
//       />
//       <button
//         type="submit"
//         className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full"
//       >
//         Encrypt
//       </button>
//     </form>
//   );
// };

// export default EncryptForm;
import React, { useState } from 'react';

const EncryptForm = ({ onEncrypt }) => {
  const [text, setText] = useState('');
  const [type, setType] = useState('caesar');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() !== '') {
      onEncrypt(text, type);  // send both text and type
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded-xl">
      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border rounded p-2 w-full mb-2"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded p-2 w-full mb-2"
      >
        <option value="caesar">Caesar Cipher</option>
        <option value="base64">Base64</option>
      </select>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Encrypt
      </button>
    </form>
  );
};

export default EncryptForm;
