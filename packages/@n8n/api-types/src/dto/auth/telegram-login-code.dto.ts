import { z } from 'zod';

import { Z } from '../../zod-class';

export class TelegramLoginCodeDto extends Z.class({
	code: z
		.string()
		.trim()
		.regex(/^\d{4,10}$/),
}) {}
