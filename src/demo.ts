import '@/styles/reset.less'
import Demo from '@/Demo.svelte'
import { mount } from 'svelte'

function getRootElement() {
  let rootElement = document.getElementById('root')
  if (!rootElement) {
    rootElement = document.createElement('div')
    rootElement.id = 'root'
    document.body.appendChild(rootElement)
  }
  return rootElement
}

export default mount(Demo, { target: getRootElement() })
