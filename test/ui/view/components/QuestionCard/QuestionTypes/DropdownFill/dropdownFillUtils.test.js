import { describe, expect, test } from "@jest/globals";
import { getDropdownFillItemOptions, getDropdownFillItems, getDropdownFillOptions } from "../../../../../../../src/ui/view/components/QuestionCard/QuestionTypes/DropdownFill/dropdownFillUtils.js";

describe("dropdownFillUtils", () => {
	test("uses each item's own options when the item has them", () => {
		const questionOptions = [
			{ id: "a", label: "a", position: 1 },
			{ id: "c", label: "c", position: 1 }
		];
		const item = {
			id: "second",
			options: [
				{ id: "d", label: "d", position: 2 },
				{ id: "c", label: "c", position: 1 }
			]
		};

		expect(getDropdownFillItemOptions(item, questionOptions).map((option) => option.id)).toEqual(["c", "d"]);
	});

	test("falls back to the question options when the item has none", () => {
		const questionOptions = [{ id: "a", label: "a", position: 1 }];

		expect(getDropdownFillItemOptions({ id: "first" }, questionOptions)).toBe(questionOptions);
		expect(getDropdownFillItemOptions({ id: "first", options: [] }, questionOptions)).toBe(questionOptions);
	});

	test("keeps dropdown options sorted by position", () => {
		const question = {
			options: [
				{ id: "availability", label: "Tilgjengelighet", position: 3 },
				{ id: "confidentiality", label: "Konfidensialitet", position: 1 },
				{ id: "integrity", label: "Integritet", position: 2 }
			]
		};

		expect(getDropdownFillOptions(question).map((option) => option.id)).toEqual([
			"confidentiality",
			"integrity",
			"availability"
		]);
	});

	test("applies random order to dropdownFill items after position sorting", () => {
		const question = {
			items: [
				{ id: "during-exam", position: 2 },
				{ id: "before-exam", position: 1 },
				{ id: "after-exam", position: 3 }
			]
		};

		expect(getDropdownFillItems(question, [2, 0, 1]).map((item) => item.id)).toEqual([
			"after-exam",
			"before-exam",
			"during-exam"
		]);
	});

	test("keeps dropdownFill items sorted by position when random order is invalid", () => {
		const question = {
			items: [
				{ id: "b", position: 2 },
				{ id: "a", position: 1 }
			]
		};

		expect(getDropdownFillItems(question, [0]).map((item) => item.id)).toEqual(["a", "b"]);
	});
});
