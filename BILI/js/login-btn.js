 // 获取元素
        const loginTrigger = document.querySelector('.login-trigger');
        const loginMask = document.querySelector('.login-mask');
        const loginModal = document.querySelector('.login-modal');
        const closeBtn = document.querySelector('.close-btn');

        // 打开弹窗
        function openModal() {
            loginMask.style.display = 'block';
            loginModal.style.display = 'block';
            // 禁止页面滚动
            document.body.style.overflow = 'hidden';
        }

        // 关闭弹窗
        function closeModal() {
            loginMask.style.display = 'none';
            loginModal.style.display = 'none';
            // 恢复页面滚动
            document.body.style.overflow = 'auto';
        }

        // 绑定事件
        loginTrigger.addEventListener('click', openModal);
        closeBtn.addEventListener('click', closeModal);
        loginMask.addEventListener('click', closeModal); // 点击遮罩层关闭弹窗

        // 可选：阻止弹窗内部点击触发遮罩层关闭
        loginModal.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // 可选：密码登录/短信登录切换（简单示例）
        const tabItems = document.querySelectorAll('.login-tabs span');
        tabItems.forEach(item => {
            item.addEventListener('click', function() {
                tabItems.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                // 这里可扩展：切换表单内容（密码框/验证码框）
            });
        });