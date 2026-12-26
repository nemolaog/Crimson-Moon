import {createRemoteJWKSet} from 'jose'
import {makeAuth} from '../lib/auth.js'

const googleKeys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
export default makeAuth(googleKeys)
