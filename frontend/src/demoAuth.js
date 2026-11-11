// Демо-авторизация для ДЗ 4. Настоящую проверку паролей необходимо перенести на backend.
const USERS_STORAGE_KEY = 'evitoDemoUsers';

const getStoredUsers = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
};

// В localStorage сохраняется только соль и результат PBKDF2, не исходный пароль.
const hashPassword = async (password, salt) => {
    const encoder = new TextEncoder();
    const key = await window.crypto.subtle.importKey(
        'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
    );
    const bits = await window.crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: encoder.encode(salt), iterations: 100000, hash: 'SHA-256' },
        key,
        256
    );
    return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('');
};

export const registerDemoUser = async (username, password) => {
    const normalizedName = username.trim();
    const users = getStoredUsers();
    if (users.some((user) => user.username.toLocaleLowerCase('ru') === normalizedName.toLocaleLowerCase('ru'))) {
        throw new Error('Пользователь с таким именем уже существует');
    }

    const salt = Array.from(window.crypto.getRandomValues(new Uint8Array(16)),
        (byte) => byte.toString(16).padStart(2, '0')).join('');
    const passwordHash = await hashPassword(password, salt);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([
        ...users,
        { username: normalizedName, salt, passwordHash },
    ]));
};

export const checkDemoCredentials = async (username, password) => {
    const user = getStoredUsers().find((entry) =>
        entry.username.toLocaleLowerCase('ru') === username.trim().toLocaleLowerCase('ru')
    );
    if (user) return (await hashPassword(password, user.salt)) === user.passwordHash;

    // Сохраняем существовавший до правок тестовый вход.
    return username.trim() === 'user' && password === 'password';
};
