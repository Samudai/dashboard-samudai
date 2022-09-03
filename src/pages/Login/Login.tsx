import React, { useEffect, useState } from 'react';
import { toggleSidebar } from 'store/features/app/slice';
import { fetchUser } from 'store/features/user/async';
import { useTypedDispatch } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import './Login.scss';

const log = 'USER1_LOG';
const pass = 'USER1_PASS';

const Login: React.FC = () => {
  const [login, setLogin] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const dispatch = useTypedDispatch();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loginValue = login.trim();
    const passwordValue = password.trim();

    if(loginValue === "" || passwordValue === "") {
      return;
    }

    if(loginValue === log && passwordValue === pass) {
      dispatch(fetchUser());
      localStorage.setItem('access_token', Date.now().toString());
    } else {
      setPassword("");
    }
  }

  useEffect(() => {
    dispatch(toggleSidebar(false));
    return () => {
      dispatch(toggleSidebar(true));
    };
  }, []);

  return (
    <div className="temp-login">
      <form className="temp-login__block" onSubmit={onSubmit}>
        <h2 className="team-login__title">Temp Login</h2>
        <Input
          className="temp-login__input"
          value={login}
          inputProps={{
            placeholder: 'Login',
            onChange: (e) => setLogin(e.target.value),
          }}
        />
        <Input
          className="temp-login__input"
          value={password}
          inputProps={{
            placeholder: 'Password',
            onChange: (e) => setPassword(e.target.value),
          }}
        />
        <Button className="team-login__btn" type='submit'>
          <span>LOGIN</span>
        </Button>
      </form>
    </div>
  );
};

export default Login;
