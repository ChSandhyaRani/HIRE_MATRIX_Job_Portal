class SandyChatbot {
    constructor() {
        this.createChatbotUI();
        this.messages = [];
        this.isOpen = false;
    }

    createChatbotUI() {
        const chatbot = document.createElement('div');
        chatbot.id = 'sandy-chatbot';
        chatbot.innerHTML = `
            <div class="chat-icon" id="chat-icon">
                <i class="fas fa-comments"></i>
            </div>
            <div class="chat-window" id="chat-window">
                <div class="chat-header">
                    <h3>Sandy - Chat Assistant</h3>
                    <button class="minimize-btn" id="minimize-btn">−</button>
                </div>
                <div class="chat-messages" id="chat-messages"></div>
                <div class="chat-input">
                    <input type="text" id="user-input" placeholder="Type your message...">
                    <button id="send-btn">Send</button>
                </div>
            </div>
        `;
        document.body.appendChild(chatbot);

        // Add event listeners
        document.getElementById('chat-icon').addEventListener('click', () => this.toggleChat());
        document.getElementById('minimize-btn').addEventListener('click', () => this.toggleChat());
        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('user-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        const chatWindow = document.getElementById('chat-window');
        this.isOpen = !this.isOpen;
        chatWindow.style.display = this.isOpen ? 'block' : 'none';
        
        if (this.isOpen && this.messages.length === 0) {
            this.addMessage('Sandy', 'Hello! 👋 I\'m Sandy, your chat assistant. How can I help you today?');
        }
    }

    addMessage(sender, text) {
        const messagesDiv = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = `message ${sender.toLowerCase()}-message`;
        messageElement.innerHTML = `
            <div class="message-content">
                <span class="sender">${sender}</span>
                <p>${text}</p>
            </div>
        `;
        messagesDiv.appendChild(messageElement);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
        this.messages.push({ sender, text });
    }

    sendMessage() {
        const input = document.getElementById('user-input');
        const message = input.value.trim();
        
        if (message) {
            this.addMessage('You', message);
            input.value = '';
            
            // Simulate bot response
            setTimeout(() => {
                this.handleResponse(message);
            }, 1000);
        }
    }

    handleResponse(userMessage) {
        // Simple response logic - can be expanded with more sophisticated AI/API integration
        const responses = {
            'hello': 'Hi there! How can I assist you today?',
            'hi': 'Hello! What can I help you with?',
            'bye': 'Goodbye! Have a great day!',
            'help': 'I can help you with general inquiries, navigation, and support. What do you need help with?'
        };

        let response = responses[userMessage.toLowerCase()] || 
            "I'm here to help! Please let me know what you're looking for, and I'll do my best to assist you.";

        this.addMessage('Sandy', response);
    }
}

// Initialize chatbot when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SandyChatbot();
});
