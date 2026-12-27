import {get,put} from '@vercel/blob'
import {makeSave} from '../lib/save.js'

export default makeSave({get,put})
