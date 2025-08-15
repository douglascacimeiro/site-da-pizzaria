
// Carrinho de compras
let cart = [];
let cartTotal = 0;

// Navegação suave
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Navegação ativa
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Função para atualizar link ativo
    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // Event listeners para navegação
    window.addEventListener('scroll', updateActiveLink);
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Gerenciamento de categorias do menu
function showCategory(category) {
    // Esconder todas as categorias
    const categories = document.querySelectorAll('.category-content');
    categories.forEach(cat => cat.classList.remove('active'));
    
    // Mostrar categoria selecionada
    document.getElementById(category).classList.add('active');
    
    // Atualizar botões
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Adicionar item ao carrinho
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showCartNotification(name);
}

// Atualizar exibição do carrinho
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Calcular total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Mostrar notificação de item adicionado
function showCartNotification(itemName) {
    // Criar notificação
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `✅ ${itemName} adicionado ao carrinho!`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Modal do carrinho
const cartIcon = document.querySelector('.cart-icon');
const modal = document.getElementById('cartModal');
const closeModal = document.querySelector('.close');

cartIcon.addEventListener('click', function() {
    showCartModal();
});

closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Mostrar modal do carrinho
function showCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Seu carrinho está vazio</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>Quantidade: ${item.quantity}</p>
                </div>
                <div>
                    <span style="font-weight: bold; color: #4caf50;">R$ ${(item.price * item.quantity).toFixed(2)}</span>
                    <button onclick="removeFromCart('${item.id}')" style="margin-left: 10px; background: #f44336; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remover</button>
                </div>
            </div>
        `).join('');
    }
    
    cartTotalElement.textContent = cartTotal.toFixed(2);
    modal.style.display = 'block';
}

// Remover item do carrinho
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartDisplay();
    showCartModal(); // Atualizar modal
}

// Finalizar pedido
function showCheckout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    modal.style.display = 'none';
    scrollToSection('contato');
    
    // Preencher resumo do pedido
    const orderSummary = cart.map(item => 
        `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const textarea = document.querySelector('#orderForm textarea');
    textarea.value = `PEDIDO:\n${orderSummary}\n\nTOTAL: R$ ${cartTotal.toFixed(2)}\n\nObservações:`;
}

// Formulário de pedido
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Adicione itens ao carrinho antes de fazer o pedido!');
        return;
    }
    
    const formData = new FormData(this);
    const name = formData.get('name') || document.querySelector('input[placeholder="Seu Nome"]').value;
    const phone = formData.get('phone') || document.querySelector('input[placeholder="Telefone"]').value;
    const address = formData.get('address') || document.querySelector('input[placeholder="Endereço Completo"]').value;
    const obs = formData.get('obs') || document.querySelector('textarea').value;
    
    if (!name || !phone || !address) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    // Criar mensagem do pedido
    const orderMessage = `
🍕 NOVO PEDIDO - PIZZARIA BELLA VISTA

👤 Cliente: ${name}
📞 Telefone: ${phone}
📍 Endereço: ${address}

🛒 ITENS:
${cart.map(item => `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`).join('\n')}

💰 TOTAL: R$ ${cartTotal.toFixed(2)}

📝 Observações: ${obs}
    `;
    
    // Simular envio do pedido
    alert('Pedido enviado com sucesso! Em breve entraremos em contato para confirmar.');
    
    // Limpar carrinho
    cart = [];
    updateCartDisplay();
    
    // Limpar formulário
    this.reset();
    
    console.log('Pedido enviado:', orderMessage);
});

// Animações de entrada
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.menu-item, .feature, .contact-item');
    animatedElements.forEach(el => observer.observe(el));
});

// CSS para animações (adicionado via JavaScript)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .cart-notification {
        font-weight: bold;
        font-size: 14px;
    }
`;
document.head.appendChild(style);

// Efeito de loading para botões
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 500);
        }
    });
});

// Validação de formulário em tempo real
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
            this.style.borderColor = '#f44336';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
});
