/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { createPortal } from 'react-dom';
import { act, fireEvent, waitFor } from '@testing-library/react';
import { render } from '../../test/rtl';
import { requiredProps } from '../../test';
import { shouldRenderCustomStyles } from '../../test/internal';

import { EuiHeader } from '../header';
import {
  EuiFlyout,
  EuiFlyoutProps,
  FLYOUT_PADDING_SIZES,
  FLYOUT_SIDES,
  FLYOUT_SIZES,
} from './flyout';
import { EuiProvider } from '../provider';
import { EuiFlyoutManager } from './manager';
import { EuiFlyoutBody } from './flyout_body';
import { MENU_DISPLAY_ALWAYS } from './const';

jest.mock('../overlay_mask', () => ({
  EuiOverlayMask: ({
    headerZindexLocation,
    maskRef,
    hasAnimation,
    ...props
  }: any) => <div {...props} ref={maskRef} />,
}));

jest.mock('../portal', () => ({
  EuiPortal: ({ children }: { children: any }) => children,
}));

describe('EuiFlyout', () => {
  test('exposes the outer scroll container separately from the flyout and body', () => {
    const flyoutRef = React.createRef<HTMLDivElement>();
    const scrollContainerRef = React.createRef<HTMLDivElement>();
    const bodyScrollContainerRef = React.createRef<HTMLDivElement>();
    const { unmount } = render(
      <EuiFlyout
        onClose={() => {}}
        aria-label="Test flyout"
        ref={flyoutRef}
        scrollContainerRef={scrollContainerRef}
      >
        <EuiFlyoutBody scrollContainerRef={bodyScrollContainerRef} />
      </EuiFlyout>
    );

    expect(scrollContainerRef.current).toHaveClass('euiFlyout__content');
    expect(flyoutRef.current).toContainElement(scrollContainerRef.current);
    expect(scrollContainerRef.current).not.toBe(flyoutRef.current);
    expect(scrollContainerRef.current).not.toBe(bodyScrollContainerRef.current);
    unmount();
    expect(scrollContainerRef.current).toBeNull();
  });

  test('exposes the outer scroll container in a managed flyout', () => {
    const scrollContainerRef = React.createRef<HTMLDivElement>();
    render(
      <EuiFlyoutManager>
        <EuiFlyout
          onClose={() => {}}
          aria-label="Test managed flyout"
          session="start"
          scrollContainerRef={scrollContainerRef}
        />
      </EuiFlyoutManager>
    );

    expect(scrollContainerRef.current).toHaveClass('euiFlyout__content');
  });

  shouldRenderCustomStyles(
    <EuiFlyout {...requiredProps} onClose={() => {}} />,
    { childProps: ['closeButtonProps', 'maskProps'] }
  );

  test('is rendered', () => {
    const { baseElement } = render(
      <EuiFlyout {...requiredProps} onClose={() => {}} />
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('renders extra screen reader instructions when fixed EuiHeaders headers exist on the page', () => {
    const { baseElement, queryByText, rerender } = render(
      <>
        <EuiHeader position="fixed" />
        <EuiFlyout {...requiredProps} onClose={() => {}} />
      </>
    );

    expect(baseElement).toMatchSnapshot();
    expect(
      queryByText('You can still continue tabbing through', { exact: false })
    ).toBeTruthy();

    // Should not shard or render instructions when `includeFixedHeadersInFocusTrap={false}
    rerender(
      <>
        <EuiHeader position="fixed" />
        <EuiFlyout onClose={() => {}} includeFixedHeadersInFocusTrap={false} />
      </>
    );
    expect(
      queryByText('You can still continue tabbing through', {
        exact: false,
      })
    ).toBeFalsy();
  });

  it('renders extra screen reader instructions when specified selector exists on the page', () => {
    const { queryByText } = render(
      <>
        <div data-custom-sidebar />
        <EuiFlyout
          {...requiredProps}
          onClose={() => {}}
          includeSelectorInFocusTrap={'[data-custom-sidebar]'}
          includeFixedHeadersInFocusTrap={false}
        />
      </>
    );

    expect(
      queryByText('You can still continue tabbing through', { exact: false })
    ).toBeTruthy();
  });

  it('renders extra screen reader instructions for child flyouts', () => {
    const { queryByText } = render(
      <EuiFlyoutManager>
        <EuiFlyout
          onClose={() => {}}
          session="start"
          flyoutMenuProps={{ title: 'Main Flyout' }}
          data-test-subj="main-flyout"
          includeSelectorInFocusTrap={[]}
          includeFixedHeadersInFocusTrap={false}
        >
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="child-flyout"
            includeSelectorInFocusTrap={[]}
            includeFixedHeadersInFocusTrap={false}
          />
        </EuiFlyout>
      </EuiFlyoutManager>
    );

    expect(
      queryByText('You can still continue tabbing through', { exact: false })
    ).toBeTruthy();
  });

  it('does not mutate the `includeSelectorInFocusTrap` array', () => {
    const childSelectors: string[] = [];
    render(
      <EuiFlyoutManager>
        <EuiFlyout onClose={() => {}} session="start">
          <EuiFlyout
            onClose={() => {}}
            includeSelectorInFocusTrap={childSelectors}
            includeFixedHeadersInFocusTrap={false}
          />
        </EuiFlyout>
      </EuiFlyoutManager>
    );

    expect(childSelectors).toEqual([]);
  });

  it('allows setting custom aria-describedby attributes', () => {
    const { getByTestSubject } = render(
      <>
        <EuiFlyout
          onClose={() => {}}
          aria-describedby="custom-test-id"
          data-test-subj="flyout"
        />
        <div id="custom-test-id" hidden>
          This flyout does X, Y, and Z
        </div>
      </>
    );
    expect(getByTestSubject('flyout')).toHaveAttribute(
      'aria-describedby',
      'generated-id custom-test-id'
    );
  });

  describe('aria-labelledby and flyout menu integration', () => {
    it('sets aria-labelledby when flyout has a visible menu', () => {
      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          flyoutMenuDisplayMode={MENU_DISPLAY_ALWAYS}
          flyoutMenuProps={{ title: 'Test Menu Title' }}
          data-test-subj="flyout"
        />
      );

      const flyout = getByTestSubject('flyout');
      const ariaLabelledBy = flyout.getAttribute('aria-labelledby');

      // Should have a generated ID for the menu title
      expect(ariaLabelledBy).toBeTruthy();
      expect(ariaLabelledBy).toMatch(/^generated-id/);
    });

    it('uses custom titleId when provided in flyoutMenuProps', () => {
      const customTitleId = 'my-custom-title-id';
      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          flyoutMenuDisplayMode={MENU_DISPLAY_ALWAYS}
          flyoutMenuProps={{
            title: 'Test Menu Title',
            titleId: customTitleId,
          }}
          data-test-subj="flyout"
        />
      );

      const flyout = getByTestSubject('flyout');
      expect(flyout).toHaveAttribute('aria-labelledby', customTitleId);
    });

    it('combines flyout menu ID with existing aria-labelledby', () => {
      const customTitleId = 'my-custom-title-id';
      const existingAriaLabelledBy = 'existing-label-id';

      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          flyoutMenuDisplayMode={MENU_DISPLAY_ALWAYS}
          flyoutMenuProps={{
            title: 'Test Menu Title',
            titleId: customTitleId,
          }}
          aria-labelledby={existingAriaLabelledBy}
          data-test-subj="flyout"
        />
      );

      const flyout = getByTestSubject('flyout');
      expect(flyout).toHaveAttribute(
        'aria-labelledby',
        `${customTitleId} ${existingAriaLabelledBy}`
      );
    });

    it('does not set aria-labelledby when flyout has no menu', () => {
      const { getByTestSubject } = render(
        <EuiFlyout onClose={() => {}} data-test-subj="flyout" />
      );

      const flyout = getByTestSubject('flyout');
      expect(flyout).not.toHaveAttribute('aria-labelledby');
    });

    it('only uses existing aria-labelledby when no menu is present', () => {
      const existingAriaLabelledBy = 'existing-label-id';

      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          aria-labelledby={existingAriaLabelledBy}
          data-test-subj="flyout"
        />
      );

      const flyout = getByTestSubject('flyout');
      expect(flyout).toHaveAttribute('aria-labelledby', existingAriaLabelledBy);
    });
  });

  describe('flyoutMenuDisplayMode', () => {
    describe('always mode', () => {
      it('renders menu even when menu has no content', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            onClose={() => {}}
            flyoutMenuProps={{}}
            flyoutMenuDisplayMode={MENU_DISPLAY_ALWAYS}
          />
        );

        expect(getByTestSubject('euiFlyoutMenu')).toBeInTheDocument();
      });
    });

    describe('auto mode', () => {
      it('renders menu when menu has content', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            onClose={() => {}}
            flyoutMenuProps={{
              trailingActions: [
                {
                  iconType: 'gear',
                  onClick: () => {},
                  'aria-label': 'Settings',
                },
              ],
            }}
          />
        );

        expect(getByTestSubject('euiFlyoutMenu')).toBeInTheDocument();
      });

      it('renders close button when menu has no content', () => {
        const { getByTestSubject, queryByTestSubject } = render(
          <EuiFlyout onClose={() => {}} flyoutMenuProps={{}} />
        );

        expect(getByTestSubject('euiFlyoutCloseButton')).toBeInTheDocument();
        expect(queryByTestSubject('euiFlyoutMenu')).not.toBeInTheDocument();
      });

      it('renders no close button when hideCloseButton is true and menu has no content', () => {
        const { queryByTestSubject } = render(
          <EuiFlyout onClose={() => {}} flyoutMenuProps={{}} hideCloseButton />
        );

        expect(queryByTestSubject('euiFlyoutMenu')).not.toBeInTheDocument();
        expect(
          queryByTestSubject('euiFlyoutCloseButton')
        ).not.toBeInTheDocument();
      });
    });

    describe('aria-labelledby', () => {
      it('includes menu titleId when menu is rendered', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            onClose={() => {}}
            flyoutMenuDisplayMode={MENU_DISPLAY_ALWAYS}
            flyoutMenuProps={{
              title: 'Test',
              titleId: 'menu-title',
            }}
            data-test-subj="flyout"
          />
        );
        expect(getByTestSubject('flyout')).toHaveAttribute(
          'aria-labelledby',
          'menu-title'
        );
      });
      it('excludes menu titleId when auto mode hides the menu', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            onClose={() => {}}
            flyoutMenuProps={{ titleId: 'menu-title' }}
            aria-labelledby="existing-label"
            data-test-subj="flyout"
          />
        );
        expect(getByTestSubject('flyout')).toHaveAttribute(
          'aria-labelledby',
          'existing-label'
        );
      });
    });
  });

  describe('props', () => {
    test('hideCloseButton', () => {
      const { baseElement } = render(
        <EuiFlyout onClose={() => {}} hideCloseButton />
      );

      expect(baseElement).toMatchSnapshot();
    });

    test('closeButtonProps', () => {
      const { baseElement } = render(
        <EuiFlyout onClose={() => {}} closeButtonProps={requiredProps} />
      );

      expect(baseElement).toMatchSnapshot();
    });

    test('closeButtonPosition can be outside', () => {
      const { baseElement } = render(
        <EuiFlyout onClose={() => {}} closeButtonPosition="outside" />
      );

      expect(baseElement).toMatchSnapshot();
    });

    test('accepts div props', () => {
      const { baseElement } = render(
        <EuiFlyout onClose={() => {}} id="imaflyout" />
      );

      expect(baseElement).toMatchSnapshot();
    });

    describe('pushAnimation', () => {
      it('renders with animations by default', () => {
        const { getByTestSubject } = render(
          <EuiFlyout data-test-subj="flyout" onClose={() => {}} />
        );

        expect(getByTestSubject('flyout')).not.toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });

      it('can render without animations', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            hasAnimation={false}
          />
        );

        expect(getByTestSubject('flyout')).toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });
    });

    describe('hasAnimation', () => {
      it('renders with animations by default', () => {
        const { getByTestSubject } = render(
          <EuiFlyout data-test-subj="flyout" onClose={() => {}} />
        );

        expect(getByTestSubject('flyout')).not.toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });

      it('can render without animations', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            hasAnimation={false}
          />
        );

        expect(getByTestSubject('flyout')).toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });
    });

    describe('sides', () => {
      FLYOUT_SIDES.forEach((side) => {
        it(`${side} is rendered`, () => {
          const { baseElement } = render(
            <EuiFlyout onClose={() => {}} side={side} />
          );

          expect(baseElement).toMatchSnapshot();
        });
      });
    });

    describe('push flyouts', () => {
      it('renders', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
          />
        );

        expect(getByTestSubject('flyout')).toMatchSnapshot();
      });

      it('is a complementary landmark that takes focus on open', async () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
            aria-labelledby="pushTitle"
          >
            <h2 id="pushTitle">Details</h2>
          </EuiFlyout>
        );
        const flyout = getByTestSubject('flyout');

        expect(flyout).toHaveAttribute('role', 'complementary');
        expect(flyout).not.toHaveAttribute('aria-modal');
        expect(flyout).toHaveAttribute('tabindex', '-1');
        expect(flyout).toHaveAccessibleName('Details');
        await waitFor(() => expect(flyout).toHaveFocus());
      });

      it('focuses a flyout named with aria-label', async () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
            aria-label="Details"
          />
        );

        await waitFor(() => expect(getByTestSubject('flyout')).toHaveFocus());
      });

      it('does not take focus when it gets an accessible name while open', async () => {
        const { getByTestSubject, rerender } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
          />
        );
        await act(async () => {
          await new Promise((resolve) => setTimeout(resolve));
        });

        rerender(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
            aria-label="Details"
          />
        );
        await act(async () => {
          await new Promise((resolve) => setTimeout(resolve));
        });

        expect(getByTestSubject('flyout')).toHaveAttribute(
          'role',
          'complementary'
        );
        expect(getByTestSubject('flyout')).not.toHaveFocus();
      });

      it('has no landmark role or focus on open without an accessible name', async () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
          />
        );

        await act(async () => {
          await new Promise((resolve) => setTimeout(resolve));
        });
        expect(getByTestSubject('flyout')).not.toHaveAttribute('role');
        expect(getByTestSubject('flyout')).not.toHaveFocus();
      });

      it('does not take focus when focus is already inside', async () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
            aria-label="Details"
          >
            <input data-test-subj="input" autoFocus />
          </EuiFlyout>
        );

        await act(async () => {
          await new Promise((resolve) => setTimeout(resolve));
        });
        expect(getByTestSubject('input')).toHaveFocus();
      });

      it('renders without animations by default', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
          />
        );

        expect(getByTestSubject('flyout')).toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });

      it('can render with animations', () => {
        const { getByTestSubject } = render(
          <EuiFlyout
            data-test-subj="flyout"
            onClose={() => {}}
            type="push"
            pushMinBreakpoint="xs"
            hasAnimation={true}
          />
        );

        expect(getByTestSubject('flyout')).not.toHaveStyleRule(
          'animation-duration',
          '0s!important'
        );
      });
    });

    test('is rendered as nav', () => {
      const { baseElement } = render(<EuiFlyout onClose={() => {}} as="nav" />);

      expect(baseElement).toMatchSnapshot();
    });

    describe('size', () => {
      FLYOUT_SIZES.forEach((size) => {
        it(`${size} is rendered`, () => {
          const { baseElement } = render(
            <EuiFlyout onClose={() => {}} size={size} />
          );

          expect(baseElement).toMatchSnapshot();
        });
      });

      it('accepts custom number', () => {
        const { baseElement } = render(
          <EuiFlyout onClose={() => {}} size={500} />
        );

        expect(baseElement).toMatchSnapshot();
      });
    });

    describe('paddingSize', () => {
      FLYOUT_PADDING_SIZES.forEach((paddingSize) => {
        it(`${paddingSize} is rendered`, () => {
          const { baseElement } = render(
            <EuiFlyout onClose={() => {}} paddingSize={paddingSize} />
          );

          expect(baseElement).toMatchSnapshot();
        });
      });
    });

    describe('maxWidth', () => {
      test('can be set to a default', () => {
        const { baseElement } = render(
          <EuiFlyout onClose={() => {}} maxWidth={true} />
        );

        expect(baseElement).toMatchSnapshot();
      });

      test('can be set to a custom number', () => {
        const { baseElement } = render(
          <EuiFlyout onClose={() => {}} maxWidth={1024} />
        );

        expect(baseElement).toMatchSnapshot();
      });

      test('can be set to a custom value and measurement', () => {
        const { baseElement } = render(
          <EuiFlyout onClose={() => {}} maxWidth="24rem" />
        );

        expect(baseElement).toMatchSnapshot();
      });
    });

    test('outsideClickCloses', () => {
      const { baseElement } = render(
        <EuiFlyout onClose={() => {}} outsideClickCloses />
      );

      expect(baseElement).toMatchSnapshot();
    });

    describe('ownFocus', () => {
      test('can be false', () => {
        const { baseElement } = render(
          <EuiFlyout onClose={() => {}} ownFocus={false} />
        );

        expect(baseElement).toMatchSnapshot();
      });

      test('can alter mask props with maskProps without throwing error', () => {
        const { baseElement } = render(
          <EuiFlyout
            onClose={() => {}}
            maskProps={{ headerZindexLocation: 'above' }}
          />
        );

        expect(baseElement).toMatchSnapshot();
      });
    });

    describe('body class', () => {
      it('adds `.euiBody--hasFlyout` class on mount', () => {
        render(<EuiFlyout onClose={() => {}} />);
        expect(document.body).toHaveClass('euiBody--hasFlyout');
      });

      it('removes `.euiBody--hasFlyout` class on unmount', () => {
        const { unmount } = render(<EuiFlyout onClose={() => {}} />);
        unmount();
        expect(document.body).not.toHaveClass('euiBody--hasFlyout');
      });

      // Regression testing
      it('should not remove and re-add `.euiBody--hasFlyout` class on resize', async () => {
        const add = jest.spyOn(document.body.classList, 'add');
        const remove = jest.spyOn(document.body.classList, 'remove');
        const { rerender } = render(
          <EuiFlyout onClose={() => {}} size={500} />
        );

        expect(add).toHaveBeenCalledTimes(1);
        expect(add).toHaveBeenLastCalledWith('euiBody--hasFlyout');

        rerender(<EuiFlyout onClose={() => {}} size={600} />);
        expect(add).toHaveBeenCalledTimes(1);
        expect(remove).not.toHaveBeenCalled();
      });
    });
  });

  describe('development warnings', () => {
    let originalNodeEnv: string | undefined;
    let warn: jest.SpyInstance;

    beforeEach(() => {
      originalNodeEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'development';
      warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
      process.env.NODE_ENV = originalNodeEnv;
      warn.mockRestore();
    });

    test('warns about `maxWidth={true}`', () => {
      render(<EuiFlyout onClose={() => {}} maxWidth={true} />);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('boolean `maxWidth` is deprecated')
      );
    });

    test('warns about `maxWidth={false}`', () => {
      render(<EuiFlyout onClose={() => {}} maxWidth={false} />);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('boolean `maxWidth` is deprecated')
      );
    });

    test('does not warn when `maxWidth` is unset or numeric', () => {
      render(<EuiFlyout onClose={() => {}} />);
      render(<EuiFlyout onClose={() => {}} maxWidth={800} />);
      expect(warn).not.toHaveBeenCalled();
    });

    test('warns about a string `maxWidth` on a resizable flyout', () => {
      render(<EuiFlyout onClose={() => {}} resizable maxWidth="50vw" />);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('numeric `maxWidth`')
      );
    });

    test('does not warn about a string `maxWidth` on a non-resizable flyout', () => {
      render(<EuiFlyout onClose={() => {}} maxWidth="50vw" />);
      expect(warn).not.toHaveBeenCalled();
    });

    test('does not warn outside development', () => {
      process.env.NODE_ENV = 'production';
      render(<EuiFlyout onClose={() => {}} maxWidth={true} />);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe('component defaults', () => {
    test('includeSelectorInFocusTrap', () => {
      const { queryByText } = render(
        <EuiProvider
          componentDefaults={{
            EuiFlyout: {
              includeSelectorInFocusTrap: ['[data-custom-sidebar]'],
            },
          }}
        >
          <div data-custom-sidebar />
          <EuiFlyout {...requiredProps} onClose={() => {}} />
        </EuiProvider>,
        {
          wrapper: undefined,
        }
      );

      expect(
        queryByText('You can still continue tabbing through', { exact: false })
      ).toBeTruthy();
    });

    test('includeFixedHeadersInFocusTrap', () => {
      const { queryByText } = render(
        <EuiProvider
          componentDefaults={{
            EuiFlyout: {
              includeFixedHeadersInFocusTrap: false,
            },
          }}
        >
          <EuiHeader position="fixed" />
          <EuiFlyout {...requiredProps} onClose={() => {}} />
        </EuiProvider>,
        {
          wrapper: undefined,
        }
      );

      expect(
        queryByText('You can still continue tabbing through', { exact: false })
      ).not.toBeTruthy();
    });
  });

  describe('push padding manager state coordination', () => {
    it('applies body padding for push flyouts', () => {
      const { container } = render(
        <EuiFlyout
          onClose={() => {}}
          type="push"
          pushMinBreakpoint="xs"
          data-test-subj="push-flyout"
        />
      );

      const flyout = container.querySelector('[data-test-subj="push-flyout"]');
      expect(flyout).toBeInTheDocument();

      // Body should have padding applied
      const bodyPaddingEnd = document.body.style.paddingInlineEnd;
      expect(bodyPaddingEnd).toBeTruthy();
    });

    it('removes body padding on unmount', () => {
      const { unmount } = render(
        <EuiFlyout
          onClose={() => {}}
          type="push"
          pushMinBreakpoint="xs"
          data-test-subj="push-flyout"
        />
      );

      // Verify padding was applied
      expect(document.body.style.paddingInlineEnd).toBeTruthy();

      unmount();

      // Verify padding was cleared
      expect(document.body.style.paddingInlineEnd).toBe('');
    });

    afterEach(() => {
      // Clean up body styles after each test
      document.body.style.paddingInlineStart = '';
      document.body.style.paddingInlineEnd = '';
    });
  });

  describe('flyout routing logic', () => {
    it('routes to child flyout automatically when nested inside a parent flyout', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          >
            {/* Child flyout nested inside parent - should auto-inherit */}
            <EuiFlyout onClose={() => {}} data-test-subj="child-flyout" />
          </EuiFlyout>
        </EuiFlyoutManager>
      );

      // Main flyout should be rendered as managed
      const mainFlyout = getByTestSubject('main-flyout');
      expect(mainFlyout).toHaveAttribute('data-managed-flyout-level', 'main');

      // Child flyout should automatically become a managed child
      const childFlyout = getByTestSubject('child-flyout');
      expect(childFlyout).toHaveAttribute('data-managed-flyout-level', 'child');
    });

    it('routes to child flyout when session is explicitly "inherit" and there is an active session', () => {
      // First render with just the main flyout to establish a session
      const { rerender, getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
        </EuiFlyoutManager>
      );

      // Now render with the child flyout added - it should detect the active session
      rerender(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="child-flyout"
            session="inherit"
          />
        </EuiFlyoutManager>
      );

      // Should render as child flyout (EuiFlyoutChild)
      const childFlyout = getByTestSubject('child-flyout');
      expect(childFlyout).toHaveAttribute('data-managed-flyout-level', 'child');
    });

    it('routes to main flyout when session is explicitly true', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="flyout"
            session="start" // Explicitly creating a new session
            flyoutMenuProps={{ title: 'Test Main Flyout' }} // Required for managed flyouts
          />
        </EuiFlyoutManager>
      );

      // Should render as main flyout (EuiFlyoutMain)
      const flyout = getByTestSubject('flyout');
      expect(flyout).toHaveAttribute('data-managed-flyout-level', 'main');
    });

    it('routes to standard flyout when session is explicitly "never" and there is an active session', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          {/* Create an active session */}
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
          {/* This flyout explicitly opts out of session management */}
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="standard-flyout"
            session="never" // Explicitly opts out of session management
          />
        </EuiFlyoutManager>
      );

      // Should render as standard flyout (EuiFlyoutComponent)
      const flyout = getByTestSubject('standard-flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to standard flyout when session="never" explicitly set and there is an active session', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          {/* Create an active session */}
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
          {/* This flyout explicitly opts out of session management */}
          <EuiFlyout
            onClose={() => {}}
            session="never"
            data-test-subj="standard-flyout"
          />
        </EuiFlyoutManager>
      );

      // Should render as standard flyout (EuiFlyoutComponent)
      const flyout = getByTestSubject('standard-flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to standard flyout when not nested inside a parent flyout', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          {/* Create an active session */}
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
          {/* This flyout is not nested inside the parent, so it doesn't auto-inherit */}
          <EuiFlyout onClose={() => {}} data-test-subj="standard-flyout" />
        </EuiFlyoutManager>
      );

      // Should render as standard flyout (EuiFlyoutComponent)
      const flyout = getByTestSubject('standard-flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to child flyout when session is explicitly "inherit" across React roots', () => {
      // This test demonstrates cross-root behavior: child is not nested in JSX tree
      // but can still inherit via explicit session="inherit"
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            session="start"
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout"
          />
          {/* Not nested, but using explicit session="inherit" */}
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="child-flyout"
            session="inherit"
          />
        </EuiFlyoutManager>
      );

      // Main flyout should be managed
      const mainFlyout = getByTestSubject('main-flyout');
      expect(mainFlyout).toHaveAttribute('data-managed-flyout-level', 'main');

      // Child flyout should become managed via explicit inherit
      const flyout = getByTestSubject('child-flyout');
      expect(flyout).toHaveAttribute('data-managed-flyout-level', 'child');
    });

    it('routes to standard flyout when there is no active session', () => {
      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          data-test-subj="flyout"
          session={undefined} // Not explicitly set
        />
      );

      // Should render as standard flyout (EuiFlyoutComponent) - no manager context
      const flyout = getByTestSubject('flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to standard flyout when session="inherit" but there is no active session', () => {
      const { getByTestSubject } = render(
        <EuiFlyout
          onClose={() => {}}
          data-test-subj="flyout"
          session="inherit" // Explicitly set to inherit, but no session to inherit from
        />
      );

      // Should gracefully degrade to standard flyout (EuiFlyoutComponent) when no session exists
      const flyout = getByTestSubject('flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to standard flyout when session="inherit" within Manager but no active session', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            data-test-subj="flyout"
            session="inherit" // Manager context exists but no main flyout has been created
          />
        </EuiFlyoutManager>
      );

      // Should gracefully degrade to standard flyout when Manager exists but no session is active
      const flyout = getByTestSubject('flyout');
      expect(flyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('routes to standard flyout when nested but parent uses session="never"', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            onClose={() => {}}
            session="never"
            data-test-subj="parent-flyout"
          >
            {/* Nested, but parent is not managed, so no auto-inheritance */}
            <EuiFlyout onClose={() => {}} data-test-subj="child-flyout" />
          </EuiFlyout>
        </EuiFlyoutManager>
      );

      // Parent should be standard flyout
      const parentFlyout = getByTestSubject('parent-flyout');
      expect(parentFlyout).not.toHaveAttribute('data-managed-flyout-level');

      // Child should also be standard flyout (no session to inherit from)
      const childFlyout = getByTestSubject('child-flyout');
      expect(childFlyout).not.toHaveAttribute('data-managed-flyout-level');
    });

    it('accepts historyKey prop with session="start" and renders without error', () => {
      const sharedKey = Symbol();
      const { getByRole } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            session="start"
            historyKey={sharedKey}
            onClose={() => {}}
            flyoutMenuProps={{ title: 'Main Flyout' }}
            aria-label="Test flyout"
          >
            Content
          </EuiFlyout>
        </EuiFlyoutManager>
      );
      const dialog = getByRole('dialog');
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveAttribute('aria-label', 'Test flyout');
      expect(dialog).toHaveAttribute('data-managed-flyout-level', 'main');
    });

    it('only renders the history popover once more than two sessions are in history', () => {
      const sharedKey = Symbol();
      const Sessions = ({ count }: { count: number }) => (
        <EuiFlyoutManager>
          {Array.from({ length: count }, (_, index) => (
            <EuiFlyout
              key={index}
              session="start"
              historyKey={sharedKey}
              onClose={() => {}}
              flyoutMenuProps={{ title: `Session ${index + 1}` }}
              aria-label={`Session ${index + 1}`}
            >
              Content
            </EuiFlyout>
          ))}
        </EuiFlyoutManager>
      );

      const { queryAllByTestSubject, rerender } = render(
        <Sessions count={2} />
      );

      // Two sessions leaves a single history entry, which the back button
      // already navigates to
      expect(
        queryAllByTestSubject('euiFlyoutMenuBackButton').length
      ).toBeGreaterThan(0);
      expect(queryAllByTestSubject('euiFlyoutMenuHistoryButton')).toHaveLength(
        0
      );

      rerender(<Sessions count={3} />);

      expect(
        queryAllByTestSubject('euiFlyoutMenuHistoryButton').length
      ).toBeGreaterThan(0);
    });
  });

  describe('ref forwarding', () => {
    it('forwards ref when session="start"', () => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <EuiFlyoutManager>
          <EuiFlyout
            session="start"
            onClose={() => {}}
            ref={ref}
            aria-label="Test flyout"
          >
            Content
          </EuiFlyout>
        </EuiFlyoutManager>
      );

      expect(ref.current).toBeInstanceOf(HTMLElement);
      // Verify it points to the flyout container (which has role="dialog")
      expect(ref.current).toHaveAttribute('role', 'dialog');
    });

    it('forwards ref when session="inherit" (child flyout)', () => {
      const childRef = React.createRef<HTMLDivElement>();

      const TestComponent = () => (
        <EuiFlyoutManager>
          <EuiFlyout
            session="start"
            onClose={() => {}}
            aria-label="Parent flyout"
          >
            <EuiFlyout
              session="inherit"
              onClose={() => {}}
              ref={childRef}
              aria-label="Child flyout"
            >
              Child Content
            </EuiFlyout>
          </EuiFlyout>
        </EuiFlyoutManager>
      );

      render(<TestComponent />);

      expect(childRef.current).toBeInstanceOf(HTMLElement);
      expect(childRef.current).not.toHaveAttribute('role', 'dialog');
      expect(childRef.current).toHaveAttribute('aria-label', 'Child flyout');
    });

    it('forwards ref when session is undefined (standard flyout)', () => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <EuiFlyout onClose={() => {}} ref={ref} aria-label="Standard flyout">
          Content
        </EuiFlyout>
      );

      expect(ref.current).toBeInstanceOf(HTMLElement);
      expect(ref.current).toHaveAttribute('role', 'dialog');
    });
  });

  describe('child flyout aria-modal behavior', () => {
    it('assigns role="dialog" and aria-modal to main flyout when no child is open', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            session="start"
            onClose={() => {}}
            data-test-subj="parent-flyout"
          />
        </EuiFlyoutManager>
      );

      const parentFlyout = getByTestSubject('parent-flyout');
      expect(parentFlyout).toHaveAttribute('role', 'dialog');
      expect(parentFlyout).toHaveAttribute('aria-modal', 'true');
    });

    it('assigns role="dialog" and aria-modal to main flyout only when child is open', () => {
      const { getByTestSubject } = render(
        <EuiFlyoutManager>
          <EuiFlyout
            session="start"
            onClose={() => {}}
            data-test-subj="parent-flyout"
          >
            <EuiFlyout
              session="inherit"
              onClose={() => {}}
              data-test-subj="child-flyout"
            />
          </EuiFlyout>
        </EuiFlyoutManager>
      );

      const parentFlyout = getByTestSubject('parent-flyout');
      const childFlyout = getByTestSubject('child-flyout');

      // Main keeps dialog semantics
      expect(parentFlyout).toHaveAttribute('role', 'dialog');
      expect(parentFlyout).toHaveAttribute('aria-modal', 'true');

      // Child defers to main (side-by-side mode is default)
      expect(childFlyout).not.toHaveAttribute('role', 'dialog');
      expect(childFlyout).not.toHaveAttribute('aria-modal');
    });
  });

  describe('onClose reason', () => {
    it("passes reason 'close-button' when the close button is clicked", () => {
      const onClose = jest.fn();
      const { getByTestSubject } = render(<EuiFlyout onClose={onClose} />);

      fireEvent.click(getByTestSubject('euiFlyoutCloseButton'));

      expect(onClose).toHaveBeenCalledWith(expect.anything(), {
        reason: 'close-button',
      });
    });

    it("passes reason 'escape' when the Escape key is pressed", () => {
      const onClose = jest.fn();
      render(<EuiFlyout onClose={onClose} />);

      fireEvent.keyDown(window, { key: 'Escape' });

      expect(onClose).toHaveBeenCalledWith(expect.anything(), {
        reason: 'escape',
      });
    });
  });

  describe('push flyout return focus', () => {
    const FlyoutWithTrigger = ({
      isOpen,
      hasTrigger = true,
      children = <button data-test-subj="inside">Inside</button>,
      ...props
    }: Partial<EuiFlyoutProps> & { isOpen: boolean; hasTrigger?: boolean }) => (
      <>
        {hasTrigger && <button data-test-subj="trigger">Trigger</button>}
        <button data-test-subj="elsewhere">Elsewhere</button>
        {isOpen && (
          <EuiFlyout
            data-test-subj="flyout"
            type="push"
            pushMinBreakpoint="xs"
            onClose={() => {}}
            {...props}
          >
            {children}
          </EuiFlyout>
        )}
      </>
    );

    const openFromTrigger = (props: Partial<EuiFlyoutProps> = {}) => {
      const result = render(<FlyoutWithTrigger isOpen={false} {...props} />);
      const trigger = result.getByTestSubject('trigger');
      trigger.focus();
      result.rerender(<FlyoutWithTrigger isOpen={true} {...props} />);
      return { ...result, trigger };
    };

    // Focus is returned after a timeout
    const flushReturnFocus = () =>
      act(() => new Promise((resolve) => setTimeout(resolve)));

    it('returns focus to the trigger when the flyout closes with focus inside it', async () => {
      const { getByTestSubject, rerender, trigger } = openFromTrigger();

      getByTestSubject('inside').focus();
      rerender(<FlyoutWithTrigger isOpen={false} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });

    it('returns focus to the trigger when focus was left on the body', async () => {
      const { rerender, trigger } = openFromTrigger();

      (document.activeElement as HTMLElement).blur();
      rerender(<FlyoutWithTrigger isOpen={false} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });

    it('returns focus to a trigger that was disabled while the flyout was open', async () => {
      const DisablesTrigger = ({ isOpen }: { isOpen: boolean }) => (
        <>
          <button data-test-subj="trigger" disabled={isOpen}>
            Trigger
          </button>
          {isOpen && (
            <EuiFlyout
              data-test-subj="flyout"
              type="push"
              pushMinBreakpoint="xs"
              aria-label="Flyout"
              onClose={() => {}}
            />
          )}
        </>
      );
      const { getByTestSubject, rerender } = render(
        <DisablesTrigger isOpen={false} />
      );
      const trigger = getByTestSubject('trigger');
      trigger.focus();
      rerender(<DisablesTrigger isOpen={true} />);
      await flushReturnFocus();
      expect(getByTestSubject('flyout')).toHaveFocus();

      rerender(<DisablesTrigger isOpen={false} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });

    it('calls `focusTrapProps.returnFocus` once on close after an outside click and a switch to push and back to overlay', async () => {
      const returnFocus = jest.fn(() => false);
      const props: Partial<EuiFlyoutProps> = {
        ownFocus: false,
        focusTrapProps: { returnFocus },
      };
      const { getByTestSubject, rerender } = render(
        <FlyoutWithTrigger isOpen={false} />
      );
      const trigger = getByTestSubject('trigger');
      trigger.focus();

      rerender(<FlyoutWithTrigger isOpen type="overlay" {...props} />);
      fireEvent.mouseDown(getByTestSubject('elsewhere'));
      rerender(<FlyoutWithTrigger isOpen type="push" {...props} />);
      rerender(<FlyoutWithTrigger isOpen type="overlay" {...props} />);
      returnFocus.mockClear();
      rerender(<FlyoutWithTrigger isOpen={false} {...props} />);
      await flushReturnFocus();

      expect(returnFocus).toHaveBeenCalledTimes(1);
    });

    it('does not take focus from the page when an `ownFocus={false}` overlay becomes a push flyout', async () => {
      const props: Partial<EuiFlyoutProps> = {
        ownFocus: false,
        'aria-label': 'Details',
      };
      const { getByTestSubject, rerender } = render(
        <FlyoutWithTrigger isOpen={false} />
      );
      getByTestSubject('trigger').focus();

      rerender(<FlyoutWithTrigger isOpen type="overlay" {...props} />);
      const elsewhere = getByTestSubject('elsewhere');
      fireEvent.mouseDown(elsewhere);
      await flushReturnFocus();
      elsewhere.focus();
      rerender(<FlyoutWithTrigger isOpen type="push" {...props} />);
      await flushReturnFocus();

      expect(getByTestSubject('flyout')).toHaveAttribute(
        'role',
        'complementary'
      );
      expect(elsewhere).toHaveFocus();
    });

    it('does not move focus that the user moved out of the flyout', async () => {
      const { getByTestSubject, rerender } = openFromTrigger();

      const elsewhere = getByTestSubject('elsewhere');
      elsewhere.focus();
      rerender(<FlyoutWithTrigger isOpen={false} />);
      await flushReturnFocus();

      expect(elsewhere).toHaveFocus();
    });

    it('does not return focus when focus moved to an element removed along with the flyout', async () => {
      const Route = ({ isOpen }: { isOpen: boolean }) => (
        <>
          <button data-test-subj="trigger">Trigger</button>
          {isOpen && (
            <div>
              <button data-test-subj="routeLink">Navigate</button>
              <EuiFlyout type="push" pushMinBreakpoint="xs" onClose={() => {}}>
                <button data-test-subj="inside">Inside</button>
              </EuiFlyout>
            </div>
          )}
        </>
      );
      const { getByTestSubject, rerender } = render(<Route isOpen={false} />);
      const trigger = getByTestSubject('trigger');
      trigger.focus();
      rerender(<Route isOpen={true} />);

      getByTestSubject('inside').focus();
      getByTestSubject('routeLink').focus();
      rerender(<Route isOpen={false} />);
      await flushReturnFocus();

      expect(trigger).not.toHaveFocus();
    });

    it('does not return focus while a remounted flyout is open, and returns it when that flyout closes', async () => {
      const Items = ({ item }: { item: number | null }) => (
        <>
          <button data-test-subj="trigger">Trigger</button>
          {item !== null && (
            <EuiFlyout
              key={item}
              type="push"
              pushMinBreakpoint="xs"
              onClose={() => {}}
            >
              <button data-test-subj={`next-${item}`}>Next item</button>
            </EuiFlyout>
          )}
        </>
      );
      const { getByTestSubject, rerender } = render(<Items item={null} />);
      const trigger = getByTestSubject('trigger');
      trigger.focus();
      rerender(<Items item={1} />);

      getByTestSubject('next-1').focus();
      rerender(<Items item={2} />);
      await flushReturnFocus();

      expect(trigger).not.toHaveFocus();

      rerender(<Items item={null} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });

    it('returns focus to the original trigger when a replacement flyout mounts in a separate commit', async () => {
      const Items = ({ item }: { item: number | null }) => (
        <>
          <button data-test-subj="trigger">Trigger</button>
          {item !== null && (
            <EuiFlyout
              key={item}
              type="push"
              pushMinBreakpoint="xs"
              onClose={() => {}}
            >
              <button data-test-subj={`next-${item}`}>Next item</button>
            </EuiFlyout>
          )}
        </>
      );
      const { getByTestSubject, rerender } = render(<Items item={null} />);
      const trigger = getByTestSubject('trigger');
      trigger.focus();
      rerender(<Items item={1} />);

      getByTestSubject('next-1').focus();
      rerender(<Items item={null} />);
      rerender(<Items item={2} />);
      await flushReturnFocus();

      expect(trigger).not.toHaveFocus();

      rerender(<Items item={null} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });

    it('does not move focus that moved elsewhere after the flyout closed', async () => {
      const { getByTestSubject, rerender, trigger } = openFromTrigger();

      getByTestSubject('inside').focus();
      rerender(<FlyoutWithTrigger isOpen={false} />);
      const elsewhere = getByTestSubject('elsewhere');
      elsewhere.focus();
      await flushReturnFocus();

      expect(elsewhere).toHaveFocus();
      expect(trigger).not.toHaveFocus();
    });

    it('does not return focus when `focusTrapProps.returnFocus` is `false`', async () => {
      const props = { focusTrapProps: { returnFocus: false } };
      const { getByTestSubject, rerender, trigger } = openFromTrigger(props);

      getByTestSubject('inside').focus();
      rerender(<FlyoutWithTrigger isOpen={false} {...props} />);
      await flushReturnFocus();

      expect(trigger).not.toHaveFocus();
    });

    it('passes `FocusOptions` from `focusTrapProps.returnFocus` to `focus()`', async () => {
      const props = {
        focusTrapProps: { returnFocus: { preventScroll: true } },
      };
      const { getByTestSubject, rerender, trigger } = openFromTrigger(props);
      const focusSpy = jest.spyOn(trigger, 'focus');

      getByTestSubject('inside').focus();
      rerender(<FlyoutWithTrigger isOpen={false} {...props} />);
      await flushReturnFocus();

      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
    });

    it.each([
      [true, true, undefined],
      [{ preventScroll: true }, true, { preventScroll: true }],
      [false, false, undefined],
      [undefined, false, undefined],
    ])(
      'when a `focusTrapProps.returnFocus` function returns %p, focuses the trigger: %p',
      async (returnValue, shouldFocus, expectedOptions) => {
        const returnFocus = jest.fn(() => returnValue as any);
        const props = { focusTrapProps: { returnFocus } };
        const { getByTestSubject, rerender, trigger } = openFromTrigger(props);
        const focusSpy = jest.spyOn(trigger, 'focus');

        getByTestSubject('inside').focus();
        rerender(<FlyoutWithTrigger isOpen={false} {...props} />);
        await flushReturnFocus();

        expect(returnFocus).toHaveBeenCalledWith(trigger);
        if (shouldFocus) {
          expect(focusSpy).toHaveBeenCalledWith(expectedOptions);
        } else {
          expect(focusSpy).not.toHaveBeenCalled();
        }
      }
    );

    it('does not return focus when the trigger was removed from the DOM', async () => {
      const { getByTestSubject, rerender, trigger } = openFromTrigger();
      const focusSpy = jest.spyOn(trigger, 'focus');

      getByTestSubject('inside').focus();
      rerender(<FlyoutWithTrigger isOpen={true} hasTrigger={false} />);
      rerender(<FlyoutWithTrigger isOpen={false} hasTrigger={false} />);
      await flushReturnFocus();

      expect(focusSpy).not.toHaveBeenCalled();
    });

    it('calls a `focusTrapProps.returnFocus` function when the trigger was removed from the DOM', async () => {
      const returnFocus = jest.fn(() => {
        document
          .querySelector<HTMLElement>('[data-test-subj="elsewhere"]')
          ?.focus();
        return false;
      });
      const props = { focusTrapProps: { returnFocus } };
      const { getByTestSubject, rerender, trigger } = openFromTrigger(props);

      getByTestSubject('inside').focus();
      rerender(
        <FlyoutWithTrigger isOpen={true} hasTrigger={false} {...props} />
      );
      rerender(
        <FlyoutWithTrigger isOpen={false} hasTrigger={false} {...props} />
      );
      await flushReturnFocus();

      expect(returnFocus).toHaveBeenCalledWith(trigger);
      expect(getByTestSubject('elsewhere')).toHaveFocus();
    });

    it('returns focus to the trigger when focus was in portalled content of the flyout', async () => {
      const portalledContent = createPortal(
        <button data-test-subj="portalled">Portalled</button>,
        document.body
      );
      const { getByTestSubject, rerender, trigger } = openFromTrigger({
        children: portalledContent,
      });

      getByTestSubject('portalled').focus();
      rerender(<FlyoutWithTrigger isOpen={false} />);
      await flushReturnFocus();

      expect(trigger).toHaveFocus();
    });
  });
});
