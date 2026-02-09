import  { useState } from 'react'
import classes from './Style.module.scss'
import { NavLink } from 'react-router'
import { useRegisterMutation } from '../../services/user'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { getUserInfo } from '../../features/userSlice/userSlice'
import { Oval } from 'react-loader-spinner'
const SignUp = () => {
    const [user, setUser] = useState( {name:"", login: "", password: "", checkPassword: ""})
    const [errors, setError] = useState("")
    const [setLogin, {isLoading}] = useRegisterMutation()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const handleClick = async () => {
        if(user.checkPassword === user.password) {
            const payload = {name: user.name, login: user.login, password: user.password}
            const data = await setLogin(payload)
            if(data?.error){
                const error: any = data.error
                setError(error.data.message)
            } else {
            localStorage.clear()
            localStorage.setItem('accessToken', data?.data.accessToken)
            dispatch(getUserInfo(data.data))
            console.log(data.data)
            navigate('/confirm') 
            window.location.reload()
            }
        } else {
            setError("Пароли не совпадают!")
        }
    }
    const errorReg: boolean = true
  return (
    <div className={classes.wrapper}>
        {
            !errorReg ? (
                <div className={classes.container}>
                    <div className={classes.item}>
                        <div className={classes.title}>
                            Регистрация
                        </div>
                        <div className={classes.inputContiner}>
                            <input 
                            value={user.name}
                            onChange={(e) => setUser({...user, name: e.target.value})} placeholder="Имя" type="text" />
                            <input 
                            value={user.login}
                            onChange={(e) => setUser({...user, login : e.target.value})} placeholder='Email' type="text" className={classes.login} />
                            <input 
                            value={user.password}
                            onChange={(e) => setUser({...user, password : e.target.value})} placeholder='Пароль' type="password" className={classes.password} />
                            <input 
                            onChange={(e) => setUser({...user, checkPassword : e.target.value})} placeholder='Повторите пароль' type="password" className={classes.login} />
                            </div>
                        <div className={classes.buttons}>
                            <button onClick={() => handleClick()} className={classes.main}>
                            {!isLoading ? (<span> Зарегистрироваться </span>) : (
                                <Oval
                                height="20"
                                width="20"
                                secondaryColor= '#1c1b1bff'
                                color="#E5FA39"
                                ariaLabel="three-dots-loading"
                                strokeWidth='3'
                                />
                            )}
                            </button>
                            <NavLink to='/login'><button className={classes.alter}>Есть аккаунт</button></NavLink>
                        </div>
                        <div className={classes.messages}>
                            <span>{errors}</span>
                        </div>
                    </div>
                </div>
            ) :
            (
               <div className={classes.container}>
                    <p className={classes.errorReg}>
                        Функция регистрации на данный момент недоступна.
                        Для оформления заказа перейдите:
                    </p>
                    <div className={classes.linkContiner}>
                    <a href="https://t.me/Orangebuketbsk1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <g clipPath="url(#clip0_1_2)">
                                <path d="M48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.2548 10.7452 48 24 48C37.2548 48 48 37.2548 48 24Z" fill="#419FD9"/>
                                <path d="M48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.2548 10.7452 48 24 48C37.2548 48 48 37.2548 48 24Z" fill="url(#paint0_linear_1_2)"/>
                                <path d="M10.7874 23.4709C17.7667 20.3663 22.4206 18.3195 24.7493 17.3305C31.3979 14.507 32.7795 14.0165 33.68 14.0002C33.878 13.9968 34.3208 14.0469 34.6077 14.2845C34.8499 14.4852 34.9165 14.7563 34.9484 14.9465C34.9803 15.1368 35.02 15.5702 34.9884 15.9088C34.6281 19.774 33.0692 29.1539 32.276 33.483C31.9404 35.3148 31.2796 35.929 30.6399 35.9891C29.2496 36.1197 28.1938 35.051 26.8473 34.1497C24.7401 32.7395 23.5498 31.8615 21.5044 30.4854C19.1407 28.895 20.673 28.0209 22.0201 26.5923C22.3726 26.2185 28.4983 20.5295 28.6169 20.0135C28.6317 19.9489 28.6455 19.7083 28.5055 19.5813C28.3655 19.4543 28.1589 19.4977 28.0098 19.5322C27.7985 19.5812 24.4323 21.8529 17.9113 26.3473C16.9558 27.0172 16.0904 27.3435 15.315 27.3264C14.4602 27.3076 12.8159 26.833 11.5935 26.4273C10.0942 25.9296 8.90254 25.6666 9.0063 24.8215C9.06035 24.3813 9.65403 23.9311 10.7874 23.4709Z" fill="white"/>
                            </g>
                            <defs>
                                <linearGradient id="paint0_linear_1_2" x1="24" y1="0" x2="24" y2="47.644" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#2AABEE"/>
                                <stop offset="1" stopColor="#229ED9"/>
                                </linearGradient>
                                <clipPath id="clip0_1_2">
                                <rect width="48" height="48" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>

                    </a>
<a className={classes.linkMax} href="https://max.ru/u/f9LHodD0cOKJTAtkniDCeLldEEO7YTmtZv5rFqVbp8h3v5DiaHmv6hMWZig">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="44" viewBox="0 0 48 44" fill="none">
              <g clip-path="url(#clip0_2547_195)">
                <path d="M36.0153 0H11.9847C5.36573 0 0 5.36573 0 11.9847V36.0153C0 42.6343 5.36573 48 11.9847 48H36.0153C42.6343 48 48 42.6343 48 36.0153V11.9847C48 5.36573 42.6343 0 36.0153 0Z" fill="url(#paint0_linear_2547_195)"/>
                <path d="M36.0153 0H11.9847C5.36573 0 0 5.36573 0 11.9847V36.0153C0 42.6343 5.36573 48 11.9847 48H36.0153C42.6343 48 48 42.6343 48 36.0153V11.9847C48 5.36573 42.6343 0 36.0153 0Z" fill="url(#paint1_radial_2547_195)"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M24.3942 42.1601C20.7939 42.1601 19.1207 41.6345 16.2125 39.5321C14.3729 41.8973 8.54754 43.7457 8.29347 40.5833C8.29347 38.2094 7.76787 36.2034 7.17219 34.0134C6.46266 31.3153 5.65674 28.3106 5.65674 23.957C5.65674 13.5589 14.1889 5.73633 24.2979 5.73633C34.4156 5.73633 42.3433 13.9444 42.3433 24.0533C42.3773 34.0059 34.3468 42.107 24.3942 42.1601ZM24.5432 14.724C19.6201 14.47 15.7832 17.8776 14.9335 23.2211C14.2327 27.6449 15.4766 33.0322 16.5366 33.3126C17.0446 33.4352 18.3236 32.4015 19.1207 31.6044C20.4389 32.515 21.9739 33.0619 23.5708 33.1899C28.6719 33.4353 33.0307 29.5518 33.3731 24.4563C33.5725 19.35 29.645 15.025 24.5432 14.7328V14.724Z" fill="white"/>
              </g>
              <defs>
                <linearGradient id="paint0_linear_2547_195" x1="5.65666" y1="36.5057" x2="48" y2="24" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#44CCFF"/>
                  <stop offset="0.662" stop-color="#5533EE"/>
                  <stop offset="1" stop-color="#9933DD"/>
                </linearGradient>
                <radialGradient id="paint1_radial_2547_195" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-1.14196 -21.0809) rotate(51.356) scale(58.2488 24)">
                  <stop stop-color="#0000FF"/>
                  <stop offset="1" stop-opacity="0"/>
                </radialGradient>
                <clipPath id="clip0_2547_195">
                  <rect width="48" height="48" fill="white"/>
                </clipPath>
              </defs>
            </svg>
</a>
                    </div>
               </div> 
            )
        }
    </div>
  )
}

export default SignUp
