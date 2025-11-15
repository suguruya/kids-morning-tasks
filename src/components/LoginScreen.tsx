import { FormEvent, useState } from 'react';

interface LoginScreenProps {
  onLogin: (name: string, password: string) => void;
  error?: string | null;
}

const LoginScreen = ({ onLogin, error }: LoginScreenProps) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onLogin(name, password);
  };

  return (
    <div className="login-card">
      <div className="login-hero">
        <p className="login-kicker">みんなでたのしく！</p>
        <h1>
          保育園<span>準備</span>チェック
        </h1>
        <p className="login-subtitle">なまえとあそびパスワードをいれるだけ</p>
      </div>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          <span>なまえ</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="ゆうちゃん"
            maxLength={12}
            required
          />
        </label>
        <label>
          <span>あそびパスワード</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="⭐️⭐️"
            maxLength={12}
            required
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="primary">
          じゅんびスタート！
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;
