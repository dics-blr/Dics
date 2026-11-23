import { handleCareerApply } from '../../server/handlers.mjs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default handleCareerApply;
