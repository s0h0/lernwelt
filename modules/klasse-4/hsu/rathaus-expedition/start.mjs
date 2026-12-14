import { mount } from '../../../../core/learning/app.mjs';
import lesson from './content.mjs';
import stations from './activities.mjs';
mount({ ...lesson, stations });
