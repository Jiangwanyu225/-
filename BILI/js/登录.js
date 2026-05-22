const loginBtn = document.getElementById('submitLogin');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const tipElement = document.querySelector('.login-tip');

// 登录验证函数
function validateLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    // 验证逻辑：账号和密码都必须为2026
    if (username === '2026' && password === '2026') {
        tipElement.style.color = 'green';
        tipElement.textContent = '登录成功！即将跳转...';
        // 可以添加登录成功后的操作，比如关闭弹窗、跳转页面等
        setTimeout(() => {
            document.querySelector('.login-modal').style.display = 'none';
            document.querySelector('.login-mask').style.display = 'none';
        }, 1500);
    } else {
        tipElement.style.color = 'red';
        tipElement.textContent = '密码错误，请重新输入';
    }
}

// 绑定登录按钮点击事件
loginBtn.addEventListener('click', validateLogin);

// 支持回车键登录
passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        validateLogin();
    }
});