import { Adminopage } from './pages/adnmin'
import { HomePage } from './pages/home'
import { ContactPage } from './pages/contact'
import { AboutPage } from './pages/about'


const routes={
 '/':HomePage,
 '/adnmin':Adminopage,
 '/contact':ContactPage,
 '/about':AboutPage,
}

function render(){
  const path = location.hash.slice(1) ||'/'
  const page = routes[path] || HomePage
  document.querySelector('#app').innerHTML=page()
}

window.addEventListener('hashchange',render)
render()