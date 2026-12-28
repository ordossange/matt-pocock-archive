// Here are some possible solutions to how to show or hide pieces of code based on environment variables

// For requiring something from another file

const something = clientSwitchRequire({
  amc: './here',
  default: './fromHereInstead'
})

// For coercing values

const somethingElse = clientSwitch({
  demo: 'someValue',
  default: 'someOtherValue'
})

// Can also be done for if statements

if (clientSwitch({ cineflix: true })) {
  return false;
}

// For running callbacks

clientSwitch({
  rtv: () => console.log('Hey'),
  default: () => null
})()

// For in JSX. If no default specified, returns null

<ClientSwitch
  options={{
    amc: <p>Hey</p>,
    itv: <span>Hello</p>
  }}
/>

// Can be declared in typescript to gain autocomplete