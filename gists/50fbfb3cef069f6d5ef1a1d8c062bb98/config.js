import React from 'react'
import { configure, addDecorator } from '@storybook/react'
import { ThemeProvider } from 'styled-components'
import itvTheme from '../src/javascript/styles/themes/itv'
import keshetTheme from '../src/javascript/styles/themes/keshet'
import { withThemesProvider } from 'storybook-addon-styled-component-theme'
import GlobalStyles from '../src/javascript/styles/GlobalStyles'

import './fonts.css'

addDecorator(storyFn => (
  <div
    style={{
      padding: '1.5rem',
    }}
  >
    <GlobalStyles />
    {storyFn()}
  </div>
))

const themes = [
  { name: 'itv', ...itvTheme },
  { name: 'keshet', ...keshetTheme },
]
addDecorator(withThemesProvider(themes))

function loadStories() {
  /**
   * Loads everything in ../app/components with
   * suffix .stories.tsx
   */
  const req = require.context('../src', true, /\.stories\.jsx$/)
  req.keys().forEach(filename => req(filename))
}

configure(loadStories, module)
