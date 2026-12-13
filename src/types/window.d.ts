import type { CalFunction } from "../scripts/cal-embed";
import type { TestData } from "../scripts/test-runner";

declare global {
	interface Window {
		__TEST_DATA__: TestData;
		Cal?: CalFunction;
	}
}
