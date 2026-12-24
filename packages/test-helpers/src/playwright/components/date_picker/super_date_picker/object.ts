/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Locator } from '@playwright/test';

import { BaseObject, type ObjectScope } from '../../../base_object';
import { EuiSuperDatePickerSelectors } from '../../../../components/date_picker/super_date_picker/selectors';

/** The start and end of a range as EUI displays them. */
export interface EuiSuperDatePickerRange {
  start: string;
  end: string;
}

/**
 * Playwright Component Object for {@link
 * https://eui.elastic.co/docs/components/forms/date-and-time/super-date-picker/ EuiSuperDatePicker}.
 *
 * `testSubj` must be set on `EuiSuperDatePicker` itself, EUI spreads it onto
 * the wrapper `<div>`. Popovers render in portals, so they are looked up on
 * the page.
 */
export class EuiSuperDatePickerObject extends BaseObject {
  /** The calendar button that opens the quick select popover. */
  readonly quickMenuButton: Locator;
  /** The quick select popover panel. Present only while open. */
  readonly quickMenu: Locator;
  /** The pretty duration button. Absent once the start and end buttons are shown. */
  readonly showDatesButton: Locator;
  /** The start date button. Absent while the pretty duration is shown. */
  readonly startButton: Locator;
  /** The end date button. Absent while the pretty duration is shown. */
  readonly endButton: Locator;
  /** The "Update" or "Refresh" button. Absent when `showUpdateButton` is false. */
  readonly applyButton: Locator;

  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiSuperDatePickerSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
    this.quickMenuButton = this.root.getByTestId(
      EuiSuperDatePickerSelectors.QUICK_MENU_BUTTON_TEST_SUBJ
    );
    this.quickMenu = this.root
      .page()
      .getByTestId(EuiSuperDatePickerSelectors.QUICK_MENU_TEST_SUBJ);
    this.showDatesButton = this.root.getByTestId(
      EuiSuperDatePickerSelectors.SHOW_DATES_BUTTON_TEST_SUBJ
    );
    this.startButton = this.root.getByTestId(
      EuiSuperDatePickerSelectors.START_BUTTON_TEST_SUBJ
    );
    this.endButton = this.root.getByTestId(
      EuiSuperDatePickerSelectors.END_BUTTON_TEST_SUBJ
    );
    this.applyButton = this.root.getByTestId(
      EuiSuperDatePickerSelectors.APPLY_BUTTON_TEST_SUBJ
    );
  }

  /** The displayed range: the pretty duration, or the start and end joined by an arrow. */
  async getText(): Promise<string> {
    await this.root.waitFor({ state: 'attached' });
    if ((await this.showDatesButton.count()) > 0) {
      return (await this.showDatesButton.innerText()).trim();
    }
    const { start, end } = await this.getRange();
    return `${start} → ${end}`;
  }

  /** The start and end as displayed. Swaps the pretty duration for the two date buttons first. */
  async getRange(): Promise<EuiSuperDatePickerRange> {
    await this.showDates();
    return {
      start: (await this.startButton.innerText()).trim(),
      end: (await this.endButton.innerText()).trim(),
    };
  }

  /** Whether a chosen range still waits for the update button. */
  async needsUpdating(): Promise<boolean> {
    const classes = (await this.root.getAttribute('class')) ?? '';
    return classes
      .split(/\s+/)
      .includes(EuiSuperDatePickerSelectors.NEEDS_UPDATING_CLASS);
  }

  /** Opens the quick select popover. No-op when already open. */
  async openQuickMenu(): Promise<void> {
    if (await this.quickMenu.isVisible()) {
      return;
    }
    await this.quickMenuButton.click();
    await this.quickMenu.waitFor({ state: 'visible' });
  }

  /** Applies a commonly used range by its label, for example "Last 15 minutes". */
  async setQuickRange(label: string): Promise<void> {
    await this.openQuickMenu();
    await this.quickMenu
      .getByTestId(
        `${
          EuiSuperDatePickerSelectors.COMMONLY_USED_TEST_SUBJ_PREFIX
        }${label.replace(' ', '_')}`
      )
      .click();
    await this.quickMenu.waitFor({ state: 'hidden' });
  }

  /**
   * Types an absolute start and end in the picker's `dateFormat` and presses
   * the update button when there is one. The end is set first so the start
   * never lands after the current end.
   */
  async setAbsoluteRange(start: string, end: string): Promise<void> {
    await this.showDates();
    await this.setAbsoluteDate(this.endButton, end);
    await this.setAbsoluteDate(this.startButton, start);
    if ((await this.applyButton.count()) > 0) {
      await this.applyButton.click();
    }
  }

  /** Presses the "Update" or "Refresh" button. */
  async refresh(): Promise<void> {
    await this.applyButton.click();
  }

  /** Swaps the pretty duration for the start and end buttons. No-op when already shown. */
  private async showDates(): Promise<void> {
    await this.root.waitFor({ state: 'attached' });
    if ((await this.showDatesButton.count()) === 0) {
      return;
    }
    await this.showDatesButton.click();
    await this.startButton.waitFor({ state: 'visible' });
    // EUI opens the start popover right away, toggle it closed again
    const panel = this.root.page().locator('[data-popover-panel]');
    if ((await panel.count()) > 0) {
      await this.startButton.click();
      await panel.waitFor({ state: 'hidden' });
    }
  }

  private async setAbsoluteDate(button: Locator, text: string): Promise<void> {
    const page = this.root.page();
    await button.click();
    const absoluteTab = page
      .getByTestId(EuiSuperDatePickerSelectors.ABSOLUTE_TAB_TEST_SUBJ)
      .filter({ visible: true });
    await absoluteTab.click();
    const input = page
      .getByTestId(EuiSuperDatePickerSelectors.ABSOLUTE_INPUT_TEST_SUBJ)
      .filter({ visible: true });
    await input.clear();
    await input.pressSequentially(text);
    await input.press('Enter');
    await page.keyboard.press('Escape');
    await input.waitFor({ state: 'hidden' });
  }
}
