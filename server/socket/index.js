const { translateText, getSuggestions } = require('../services/gemini.service');

const rooms = new Map(); // roomId -> { users: Map, languages: Set }

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('join-room', ({ roomId, username, language }) => {
      socket.join(roomId);
      
      if (!rooms.has(roomId)) {
        rooms.set(roomId, { users: new Map(), languages: new Set() });
      }

      const room = rooms.get(roomId);
      room.users.set(socket.id, { username, language });
      room.languages.add(language);

      console.log(`${username} joined room: ${roomId} with language: ${language}`);
      
      // Notify others in the room
      socket.to(roomId).emit('user-joined', { username, language });
    });

    socket.on('send-message', async (data) => {
      const { roomId, text, senderName, senderLanguage } = data;
      const room = rooms.get(roomId);

      if (room) {
        const translations = {};
        
        // Translate for each unique language in the room (except sender's)
        const translationPromises = Array.from(room.languages)
          .filter(lang => lang !== senderLanguage)
          .map(async (lang) => {
            const translatedText = await translateText(text, lang, senderLanguage);
            translations[lang] = translatedText;
          });

        await Promise.all(translationPromises);

        const messageId = Date.now().toString();
        const timestamp = new Date().toISOString();

        // Broadcast to everyone in the room
        io.to(roomId).emit('receive-message', {
          id: messageId,
          text,
          senderName,
          senderLanguage,
          translations,
          timestamp
        });

        // Optionally send suggestions to the sender if they want it
        // Or we could have a separate 'get-suggestions' event
      }
    });

    socket.on('get-ai-suggestions', async ({ roomId, messageContext, userLang }) => {
      const suggestions = await getSuggestions(messageContext, userLang);
      socket.emit('ai-suggestions', suggestions);
    });

    socket.on('disconnecting', () => {
      for (const roomId of socket.rooms) {
        if (rooms.has(roomId)) {
          const room = rooms.get(roomId);
          const user = room.users.get(socket.id);
          if (user) {
            room.users.delete(socket.id);
            
            // Recalculate unique languages in the room
            const remainingLanguages = new Set();
            room.users.forEach(u => remainingLanguages.add(u.language));
            room.languages = remainingLanguages;

            socket.to(roomId).emit('user-left', { username: user.username });
          }
        }
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};
