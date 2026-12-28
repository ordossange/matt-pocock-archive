import { variables } from 'cssSettings';
import createThemeFunctions from 'createThemeFunctions';

const theme = createThemeFunctions<typeof variables>(variables);

export default theme;
