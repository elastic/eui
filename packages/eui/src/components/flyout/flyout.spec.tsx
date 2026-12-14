/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../cypress/support" />

import React, { useRef, useState } from 'react';
import { css } from '@emotion/react';

import { EuiButton } from '../button';
import { EuiCollapsibleNav, EuiCollapsibleNavGroup } from '../collapsible_nav';
import { EuiFlexGroup } from '../flex';
import { EuiFlyout, EuiFlyoutProps } from './flyout';
import { EuiFlyoutBody } from './flyout_body';
import { EuiFlyoutFooter } from './flyout_footer';
import { EuiFlyoutHeader } from './flyout_header';
import { EuiGlobalToastList } from '../toast';
import {
  EuiHeader,
  EuiHeaderSection,
  EuiHeaderSectionItemButton,
} from '../header';
import { EuiIcon } from '../icon';
import { EuiPanel } from '../panel';
import { EuiPopover } from '../popover';
import { EuiText } from '../text';
import { EuiTitle } from '../title';
import { useEuiTheme } from '../../services';
import { EuiFlyoutManager, useFlyoutManager } from './manager';

const childrenDefault = (
  <>
    <button data-test-subj="itemA">Item A</button>
    <button data-test-subj="itemB">Item B</button>
    <button data-test-subj="itemC">Item C</button>
    <input data-test-subj="itemD" />
  </>
);

const shortViewport = { viewportWidth: 640, viewportHeight: 360 };

const Flyout = ({
  children = childrenDefault,
  hasTrigger = false,
  ...rest
}) => {
  const [isOpen, setIsOpen] = useState(hasTrigger ? false : true);

  return (
    <>
      {hasTrigger && (
        <EuiButton
          onClick={() => setIsOpen(!isOpen)}
          data-test-subj="flyoutSpecTrigger"
        >
          Trigger
        </EuiButton>
      )}
      {isOpen ? (
        <EuiFlyout
          data-test-subj="flyoutSpec"
          onClose={() => setIsOpen(false)}
          {...rest}
        >
          {children}
        </EuiFlyout>
      ) : null}
    </>
  );
};

describe('EuiFlyout', () => {
  describe('Layout behavior', () => {
    it('does not create a scroll container for flyouts without a body', () => {
      cy.mount(<Flyout>Flyout content</Flyout>);

      cy.get('[data-test-subj="euiFlyoutContent"]')
        .should('have.css', 'overflow-x', 'visible')
        .and('have.css', 'overflow-y', 'visible');
    });

    it('keeps body accessible in short viewports', shortViewport, () => {
      cy.mount(
        <Flyout closeButtonPosition="outside" resizable>
          <EuiFlyoutHeader data-test-subj="flyoutHeader">
            <div
              css={css`
                block-size: 160px;
              `}
            >
              Header content
            </div>
          </EuiFlyoutHeader>
          <EuiFlyoutBody>
            <div
              css={css`
                block-size: 400px;
                display: flex;
                align-items: flex-end;
              `}
            >
              <button data-test-subj="bodyAction">Body action</button>
            </div>
          </EuiFlyoutBody>
          <EuiFlyoutFooter data-test-subj="flyoutFooter">
            <div
              css={css`
                block-size: 160px;
              `}
            >
              Footer content
            </div>
          </EuiFlyoutFooter>
        </Flyout>
      );

      cy.get('[data-test-subj="euiFlyoutBodyOverflow"]').should(($body) => {
        expect($body[0].clientHeight).to.be.greaterThan(0);
        expect($body[0].scrollHeight).to.be.greaterThan($body[0].clientHeight);
      });
      cy.get('[data-test-subj="flyoutSpec"]')
        .should('have.css', 'overflow-x', 'visible')
        .and('have.css', 'overflow-y', 'visible')
        .its('0.scrollTop')
        .should('equal', 0);
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').should('be.visible');
      cy.get('[data-test-subj="euiResizableButton"]').should('be.visible');
      cy.get('[data-test-subj="flyoutHeader"]').should('be.visible');
      cy.get('[data-test-subj="flyoutFooter"]')
        .scrollIntoView()
        .should('be.visible');
      cy.get('[data-test-subj="euiFlyoutContent"]')
        .its('0.scrollTop')
        .should('be.greaterThan', 0);
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').should('be.visible');
      cy.get('[data-test-subj="flyoutSpec"]')
        .its('0.scrollTop')
        .should('equal', 0);
      cy.get('[data-test-subj="bodyAction"]')
        .scrollIntoView()
        .should('be.visible');
      cy.get('[data-test-subj="euiFlyoutBodyOverflow"]')
        .its('0.scrollTop')
        .should('be.greaterThan', 0);
    });
  });

  describe('Focus behavior', () => {
    it('focuses the flyout wrapper by default', () => {
      cy.mount(<Flyout />);
      cy.focused().should('have.class', 'euiFlyout');
      cy.focused().should('have.attr', 'data-autofocus', 'true');
    });

    it('traps focus and cycles tabbable items', () => {
      cy.mount(<Flyout />);
      cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      cy.repeatRealPress('Tab', 4);
      cy.get('[data-test-subj="itemC"]').should('be.focused');
      cy.repeatRealPress('Tab', 3);
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').should('be.focused');
    });

    it('allows tabbing between main and child flyouts in side-by-side mode', () => {
      const FlyoutWithChild = () => {
        const [isOpen, setIsOpen] = useState(true);
        const [isChildOpen, setIsChildOpen] = useState(true);

        return (
          <EuiFlyoutManager>
            {isOpen && (
              <EuiFlyout
                session="start"
                onClose={() => setIsOpen(false)}
                data-test-subj="mainFlyout"
              >
                <EuiFlyoutBody>
                  <button data-test-subj="mainItem">Main Item</button>
                </EuiFlyoutBody>
                {isChildOpen && (
                  <EuiFlyout
                    session="inherit"
                    onClose={() => setIsChildOpen(false)}
                    data-test-subj="childFlyout"
                  >
                    <EuiFlyoutBody>
                      <button data-test-subj="childItem">Child Item</button>
                    </EuiFlyoutBody>
                  </EuiFlyout>
                )}
              </EuiFlyout>
            )}
          </EuiFlyoutManager>
        );
      };
      cy.viewport(1200, 800); // Wide viewport for side-by-side
      cy.mount(<FlyoutWithChild />);

      cy.get('[data-test-subj="mainFlyout"]').should('be.focused');
      cy.get('[data-test-subj="childFlyout"]').should('exist');

      // Tab through main item
      cy.repeatRealPress('Tab', 3);
      cy.get('[data-test-subj="mainItem"]').should('be.focused');

      // Tab through child item
      cy.repeatRealPress('Tab', 4);
      cy.get('[data-test-subj="childItem"]').should('be.focused');

      // Navigate back to main item
      cy.repeatRealPress('Tab', 4);
      cy.get('[data-test-subj="mainItem"]').should('be.focused');
    });

    it('does not focus trap or scrollLock for push flyouts', () => {
      cy.mount(
        <>
          <div style={{ height: 2000 }}>Body scroll</div>
          <Flyout type="push" pushMinBreakpoint="xs" size="100px" />
        </>
      );

      cy.get('body').realClick({ position: 'topLeft' }).realPress('End'); // TODO: Use cypress-real-event's `realMouseWheel` API, whenever they release it
      cy.wait(500); // Wait a tick to let scroll position update
      cy.window().its('scrollY').should('not.equal', 0);
    });
  });

  describe('Return focus behavior', () => {
    it('returns focus to the trigger on close', () => {
      cy.mount(<Flyout hasTrigger />);

      cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
      cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
      cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
    });

    it('does not return focus to the trigger when `focusTrapProps.returnFocus` is `false`', () => {
      cy.mount(<Flyout hasTrigger focusTrapProps={{ returnFocus: false }} />);

      cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
      cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
      cy.get('[data-test-subj="flyoutSpecTrigger"]').should('not.be.focused');
    });

    it('returns focus to the trigger in the main flyout when a side-by-side child closes', () => {
      const FlyoutWithChildTrigger = () => {
        const [isChildOpen, setIsChildOpen] = useState(false);

        return (
          <EuiFlyoutManager>
            <EuiFlyout
              session="start"
              onClose={() => {}}
              data-test-subj="mainFlyout"
            >
              <EuiFlyoutBody>
                <button
                  data-test-subj="childTrigger"
                  onClick={() => setIsChildOpen(true)}
                >
                  Open child
                </button>
              </EuiFlyoutBody>
              {isChildOpen && (
                <EuiFlyout
                  session="inherit"
                  onClose={() => setIsChildOpen(false)}
                  data-test-subj="childFlyout"
                >
                  <EuiFlyoutBody>Child</EuiFlyoutBody>
                </EuiFlyout>
              )}
            </EuiFlyout>
          </EuiFlyoutManager>
        );
      };
      cy.viewport(1200, 800); // Wide viewport for side-by-side
      cy.mount(<FlyoutWithChildTrigger />);

      cy.get('[data-test-subj="childTrigger"]').click();
      cy.get('[data-test-subj="childFlyout"]').should('be.focused');
      cy.get(
        '[data-test-subj="childFlyout"] [data-test-subj="euiFlyoutCloseButton"]'
      ).click();
      cy.get('[data-test-subj="childFlyout"]').should('not.exist');
      cy.get('[data-test-subj="childTrigger"]').should('be.focused');
    });

    it('returns focus to a custom element', () => {
      const FlyoutWrapper = () => {
        const customTriggerRef = useRef<HTMLButtonElement>(null);

        return (
          <>
            <EuiButton
              buttonRef={customTriggerRef}
              data-test-subj="flyoutSpecCustomTrigger"
            >
              Custom trigger
            </EuiButton>
            <Flyout
              hasTrigger
              focusTrapProps={{
                returnFocus: () => {
                  customTriggerRef.current?.focus();
                  return false;
                },
              }}
            />
          </>
        );
      };
      cy.mount(<FlyoutWrapper />);

      cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
      cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
      cy.get('[data-test-subj="flyoutSpecTrigger"]').should('not.be.focused');
      cy.get('[data-test-subj="flyoutSpecCustomTrigger"]').should('be.focused');
    });

    describe('push flyouts', () => {
      it('returns focus to the trigger on close', () => {
        cy.mount(<Flyout hasTrigger type="push" pushMinBreakpoint="xs" />);

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('exist');
        cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
        cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
      });

      it('returns focus to the trigger after switching from overlay to push while open', () => {
        cy.viewport(800, 600);
        cy.mount(<Flyout hasTrigger type="push" pushMinBreakpoint="l" />);

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('.euiOverlayMask').should('exist');
        cy.viewport(1400, 800);
        cy.get('.euiOverlayMask').should('not.exist');

        cy.get('[data-test-subj="itemA"]').click();
        cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('not.exist');
        cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
      });

      it('returns focus to the trigger after switching from push to overlay while open', () => {
        cy.viewport(1400, 800);
        cy.mount(<Flyout hasTrigger type="push" pushMinBreakpoint="l" />);

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('exist');
        cy.get('.euiOverlayMask').should('not.exist');
        cy.get('[data-test-subj="itemA"]').click();
        cy.viewport(800, 600);
        cy.get('.euiOverlayMask').should('exist');

        cy.get('[data-test-subj="itemA"]').click();
        cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('not.exist');
        cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
      });

      it('returns focus to the trigger after switching from overlay to push without an accessible name', () => {
        cy.viewport(800, 600);
        cy.mount(<Flyout hasTrigger type="push" pushMinBreakpoint="l" />);

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('.euiOverlayMask').should('exist');
        cy.viewport(1400, 800);
        cy.get('.euiOverlayMask').should('not.exist');
        cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
      });

      it('keeps focus in the flyout after switching from overlay to push', () => {
        cy.viewport(800, 600);
        cy.mount(
          <Flyout
            hasTrigger
            type="push"
            pushMinBreakpoint="l"
            aria-label="Flyout"
          />
        );

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('.euiOverlayMask').should('exist');
        cy.viewport(1400, 800);
        cy.get('.euiOverlayMask').should('not.exist');
        cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      });

      it('focuses a flyout opened as push', () => {
        cy.viewport(1400, 800);
        cy.mount(
          <Flyout
            hasTrigger
            type="push"
            pushMinBreakpoint="l"
            aria-label="Flyout"
          />
        );

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');
      });

      it('returns focus to the trigger after an outside click with ownFocus={false}', () => {
        cy.viewport(1400, 800);
        cy.mount(
          <>
            <Flyout
              hasTrigger
              type="overlay"
              ownFocus={false}
              outsideClickCloses={false}
            />
            <p data-test-subj="outsideContent" style={{ width: 'fit-content' }}>
              Page content
            </p>
          </>
        );

        cy.get('[data-test-subj="flyoutSpecTrigger"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('exist');
        cy.get('[data-test-subj="outsideContent"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('exist');

        cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
        cy.get('[data-test-subj="flyoutSpec"]').should('not.exist');
        cy.get('[data-test-subj="flyoutSpecTrigger"]').should('be.focused');
      });
    });

    describe('managed flyouts', () => {
      const ManagedFlyouts = () => {
        const [isMainOpen, setIsMainOpen] = useState(false);
        const [isChildOpen, setIsChildOpen] = useState(false);

        const CloseAllButton = () => {
          const { closeAllFlyouts } = useFlyoutManager()!;
          return (
            <button
              data-test-subj="closeAllFromManager"
              onClick={closeAllFlyouts}
            >
              Close all from the manager
            </button>
          );
        };

        return (
          <EuiFlyoutManager>
            <EuiButton
              onClick={() => setIsMainOpen(true)}
              data-test-subj="mainTrigger"
            >
              Open main
            </EuiButton>
            {isMainOpen && (
              <EuiFlyout
                session="start"
                aria-label="Main flyout"
                type="push"
                pushMinBreakpoint="xs"
                onClose={() => {
                  setIsMainOpen(false);
                  setIsChildOpen(false);
                }}
                data-test-subj="mainFlyout"
              >
                <EuiFlyoutBody>
                  <button
                    data-test-subj="childTrigger"
                    onClick={() => setIsChildOpen(true)}
                  >
                    Open child
                  </button>
                </EuiFlyoutBody>
                {isChildOpen && (
                  <EuiFlyout
                    session="inherit"
                    aria-label="Child flyout"
                    onClose={() => setIsChildOpen(false)}
                    data-test-subj="childFlyout"
                  >
                    <EuiFlyoutBody>
                      <button
                        data-test-subj="closeAllFromConsumer"
                        onClick={() => {
                          setIsMainOpen(false);
                          setIsChildOpen(false);
                        }}
                      >
                        Close all from the consumer
                      </button>
                      <CloseAllButton />
                    </EuiFlyoutBody>
                  </EuiFlyout>
                )}
              </EuiFlyout>
            )}
          </EuiFlyoutManager>
        );
      };

      const openMainAndChild = () => {
        cy.viewport(1400, 800);
        cy.mount(<ManagedFlyouts />);
        cy.get('[data-test-subj="mainTrigger"]').click();
        cy.get('[data-test-subj="childTrigger"]').click();
        cy.get('[data-test-subj="childFlyout"]').should('exist');
      };

      it('returns focus to the main trigger when the session closes with focus in the child', () => {
        openMainAndChild();

        cy.get('[data-test-subj="closeAllFromConsumer"]').click();
        cy.get('[data-test-subj="mainFlyout"]').should('not.exist');
        cy.focused().should('have.attr', 'data-test-subj', 'mainTrigger');
      });

      it('returns focus to the main trigger when the manager closes the session with focus in the child', () => {
        openMainAndChild();

        cy.get('[data-test-subj="closeAllFromManager"]').click();
        cy.get('[data-test-subj="mainFlyout"]').should('not.exist');
        cy.focused().should('have.attr', 'data-test-subj', 'mainTrigger');
      });

      const historyKey = Symbol('history');

      const SessionHistory = () => {
        const [isFirstOpen, setIsFirstOpen] = useState(false);
        const [isSecondOpen, setIsSecondOpen] = useState(false);

        return (
          <EuiFlyoutManager>
            <EuiButton
              onClick={() => setIsFirstOpen(true)}
              data-test-subj="firstTrigger"
            >
              Open first
            </EuiButton>
            {isFirstOpen && (
              <EuiFlyout
                session="start"
                historyKey={historyKey}
                aria-label="First flyout"
                type="push"
                pushMinBreakpoint="xs"
                onClose={() => setIsFirstOpen(false)}
                data-test-subj="firstFlyout"
              >
                <EuiFlyoutBody>
                  <button
                    data-test-subj="secondTrigger"
                    onClick={() => setIsSecondOpen(true)}
                  >
                    Open second
                  </button>
                </EuiFlyoutBody>
              </EuiFlyout>
            )}
            {isSecondOpen && (
              <EuiFlyout
                session="start"
                historyKey={historyKey}
                aria-label="Second flyout"
                type="push"
                pushMinBreakpoint="xs"
                onClose={() => setIsSecondOpen(false)}
                data-test-subj="secondFlyout"
              >
                <EuiFlyoutBody>
                  <button
                    data-test-subj="closeHistoryGroup"
                    onClick={() => {
                      setIsFirstOpen(false);
                      setIsSecondOpen(false);
                    }}
                  >
                    Close both
                  </button>
                </EuiFlyoutBody>
              </EuiFlyout>
            )}
          </EuiFlyoutManager>
        );
      };

      const openBothSessions = () => {
        cy.viewport(1400, 800);
        cy.mount(<SessionHistory />);
        cy.get('[data-test-subj="firstTrigger"]').click();
        cy.get('[data-test-subj="secondTrigger"]').click();
        cy.get('[data-test-subj="secondFlyout"]').should('exist');
      };

      it('returns focus into the previous session when navigating back', () => {
        openBothSessions();

        cy.get('[data-test-subj="secondFlyout"]')
          .find('[data-test-subj="euiFlyoutMenuBackButton"]')
          .click();
        cy.get('[data-test-subj="secondFlyout"]').should('not.exist');
        cy.focused().should('have.attr', 'data-test-subj', 'secondTrigger');
      });

      it('returns focus to the page trigger when the history group closes at once', () => {
        openBothSessions();

        cy.get('[data-test-subj="closeHistoryGroup"]').click();
        cy.get('[data-test-subj="firstFlyout"]').should('not.exist');
        cy.focused().should('have.attr', 'data-test-subj', 'firstTrigger');
      });

      describe('overlay sessions in one history group', () => {
        const overlayHistoryKey = Symbol('overlayHistory');

        const OverlaySessionHistory = ({
          firstProps,
          secondProps,
        }: {
          firstProps?: Partial<EuiFlyoutProps>;
          secondProps?: Partial<EuiFlyoutProps>;
        }) => {
          const [isFirstOpen, setIsFirstOpen] = useState(false);
          const [isSecondOpen, setIsSecondOpen] = useState(false);

          return (
            <EuiFlyoutManager>
              <EuiButton
                onClick={() => setIsFirstOpen(true)}
                isDisabled={isFirstOpen}
                data-test-subj="firstTrigger"
              >
                Open first
              </EuiButton>
              <button data-test-subj="pageButton">Page button</button>
              {isFirstOpen && (
                <EuiFlyout
                  session="start"
                  historyKey={overlayHistoryKey}
                  aria-label="First flyout"
                  size="s"
                  onClose={() => setIsFirstOpen(false)}
                  data-test-subj="firstFlyout"
                  {...firstProps}
                >
                  <EuiFlyoutBody>
                    <button
                      data-test-subj="secondTrigger"
                      onClick={() => setIsSecondOpen(true)}
                    >
                      Open second
                    </button>
                  </EuiFlyoutBody>
                </EuiFlyout>
              )}
              {isSecondOpen && (
                <EuiFlyout
                  session="start"
                  historyKey={overlayHistoryKey}
                  aria-label="Second flyout"
                  size="m"
                  onClose={() => setIsSecondOpen(false)}
                  data-test-subj="secondFlyout"
                  {...secondProps}
                >
                  <EuiFlyoutBody>
                    <button data-test-subj="secondButton">Second</button>
                  </EuiFlyoutBody>
                </EuiFlyout>
              )}
            </EuiFlyoutManager>
          );
        };

        const openBothOverlays = (
          props: Parameters<typeof OverlaySessionHistory>[0] = {}
        ) => {
          cy.viewport(1000, 700);
          cy.mount(<OverlaySessionHistory {...props} />);
          cy.get('[data-test-subj="firstTrigger"]').focus();
          cy.realPress('Enter');
          cy.get('[data-test-subj="secondTrigger"]').click();
          cy.get('[data-test-subj="secondFlyout"]').should('exist');
        };

        it('returns focus to the page trigger when the close button closes the group', () => {
          openBothOverlays();

          cy.get('[data-test-subj="secondFlyout"]')
            .find('[data-test-subj="euiFlyoutCloseButton"]')
            .click();
          cy.get('[data-test-subj="firstFlyout"]').should('not.exist');
          cy.focused().should('have.attr', 'data-test-subj', 'firstTrigger');
        });

        it('returns focus to the page trigger when closing the first flyout after navigating back', () => {
          openBothOverlays();

          cy.get('[data-test-subj="secondFlyout"]')
            .find('[data-test-subj="euiFlyoutMenuBackButton"]')
            .click();
          cy.get('[data-test-subj="secondFlyout"]').should('not.exist');
          cy.focused().should('have.attr', 'data-test-subj', 'secondTrigger');

          cy.get('[data-test-subj="firstFlyout"]')
            .find('[data-test-subj="euiFlyoutCloseButton"]')
            .click();
          cy.get('[data-test-subj="firstFlyout"]').should('not.exist');
          cy.focused().should('have.attr', 'data-test-subj', 'firstTrigger');
        });

        it('calls a `returnFocus` callback once when closing the first flyout after navigating back', () => {
          const returnFocus = cy.stub().returns(false);
          openBothOverlays({ firstProps: { focusTrapProps: { returnFocus } } });

          cy.get('[data-test-subj="secondFlyout"]')
            .find('[data-test-subj="euiFlyoutMenuBackButton"]')
            .click();
          cy.get('[data-test-subj="secondFlyout"]').should('not.exist');
          cy.get('[data-test-subj="firstFlyout"]')
            .find('[data-test-subj="euiFlyoutCloseButton"]')
            .click();
          cy.get('[data-test-subj="firstFlyout"]').should('not.exist');
          cy.wait(100);
          cy.wrap(returnFocus).should('have.been.calledOnce');
        });

        it('does not pull focus into the backgrounded flyout when a push flyout is on top', () => {
          openBothOverlays({
            secondProps: { type: 'push', pushMinBreakpoint: 'xs' },
          });

          cy.get('[data-test-subj="pageButton"]').realClick();
          cy.focused().should('have.attr', 'data-test-subj', 'pageButton');
          cy.get('[data-test-subj="secondButton"]').realClick();
          cy.focused().should('have.attr', 'data-test-subj', 'secondButton');
        });

        it('does not pull focus into the backgrounded flyout after a click outside an `ownFocus={false}` flyout', () => {
          openBothOverlays({ secondProps: { ownFocus: false } });

          cy.get('[data-test-subj="pageButton"]').realClick();
          cy.focused().should('have.attr', 'data-test-subj', 'pageButton');
        });

        it('returns focus to the page trigger after the backgrounded flyout crosses `pushMinBreakpoint` and back', () => {
          openBothOverlays({
            firstProps: { type: 'push', pushMinBreakpoint: 'xl' },
          });

          cy.viewport(1400, 700);
          cy.get('[data-test-subj="secondFlyout"]').should('exist');
          cy.viewport(1000, 700);
          cy.get('[data-test-subj="secondFlyout"]')
            .find('[data-test-subj="euiFlyoutMenuBackButton"]')
            .click();
          cy.get('[data-test-subj="secondFlyout"]').should('not.exist');

          cy.get('[data-test-subj="firstFlyout"]')
            .find('[data-test-subj="euiFlyoutCloseButton"]')
            .click();
          cy.get('[data-test-subj="firstFlyout"]').should('not.exist');
          cy.focused().should('have.attr', 'data-test-subj', 'firstTrigger');
        });
      });

      it('does not return focus into an inactive session', () => {
        const sharedHistoryKey = Symbol('shared');
        const FLYOUTS = ['a', 'b', 'c', 'd'] as const;
        const nextFlyout = { a: 'b', b: 'c', c: 'd' } as Record<string, string>;

        const SiblingSessions = () => {
          const [isOpen, setIsOpen] = useState({
            a: false,
            b: false,
            c: false,
            d: false,
          });
          const open = (id: string) =>
            setIsOpen((state) => ({ ...state, [id]: true }));

          return (
            <EuiFlyoutManager>
              <EuiButton onClick={() => open('a')} data-test-subj="triggerA">
                Open A
              </EuiButton>
              {FLYOUTS.map(
                (id) =>
                  isOpen[id] && (
                    <EuiFlyout
                      key={id}
                      session="start"
                      historyKey={
                        id === 'b' || id === 'd' ? sharedHistoryKey : undefined
                      }
                      aria-label={`Flyout ${id}`}
                      type="push"
                      pushMinBreakpoint="xs"
                      onClose={() =>
                        setIsOpen((state) => ({ ...state, [id]: false }))
                      }
                      data-test-subj={`flyout-${id}`}
                    >
                      <EuiFlyoutBody>
                        {nextFlyout[id] ? (
                          <button
                            data-test-subj={`trigger-${nextFlyout[id]}`}
                            onClick={() => open(nextFlyout[id])}
                          >
                            Open {nextFlyout[id]}
                          </button>
                        ) : (
                          <button
                            data-test-subj="closeBAndD"
                            onClick={() =>
                              setIsOpen((state) => ({
                                ...state,
                                b: false,
                                d: false,
                              }))
                            }
                          >
                            Close B and D
                          </button>
                        )}
                      </EuiFlyoutBody>
                    </EuiFlyout>
                  )
              )}
            </EuiFlyoutManager>
          );
        };

        cy.viewport(1400, 800);
        cy.mount(<SiblingSessions />);
        cy.get('[data-test-subj="triggerA"]').click();
        cy.get('[data-test-subj="trigger-b"]').click();
        cy.get('[data-test-subj="trigger-c"]').click();
        cy.get('[data-test-subj="trigger-d"]').click();
        cy.get('[data-test-subj="flyout-d"]').should('exist');

        cy.get('[data-test-subj="closeBAndD"]').click();
        cy.get('[data-test-subj="flyout-d"]').should('not.exist');
        cy.get('[data-test-subj="flyout-b"]').should('not.exist');
        cy.focused().should('have.attr', 'data-test-subj', 'trigger-d');
      });
    });
  });

  describe('Close behavior: standard', () => {
    it('closes the flyout when the close button is clicked', () => {
      cy.mount(<Flyout />);
      cy.get('[data-test-subj="euiFlyoutCloseButton"]')
        .click()
        .then(() => {
          expect(cy.get('[data-test-subj="flyoutSpec"]').should('not.exist'));
        });
    });

    it('closes the flyout with `escape` key', () => {
      cy.mount(<Flyout />);
      cy.realPress('Escape').then(() => {
        expect(cy.get('[data-test-subj="flyoutSpec"]').should('not.exist'));
      });
    });
  });

  describe('Close behavior: outside clicks', () => {
    // We're using toasts here to trigger outside clicks, as a UX case where
    // we would generally expect toasts overlaid on top of a flyout *not* to close the flyout
    const FlyoutWithToasts = ({ children = childrenDefault, ...rest }) => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <>
          {isOpen ? (
            <EuiFlyout
              data-test-subj="flyoutSpec"
              onClose={() => setIsOpen(false)}
              {...rest}
            >
              {children}
            </EuiFlyout>
          ) : null}
          <EuiGlobalToastList
            toasts={[
              {
                title: 'Toast!',
                text: 'Yeah toast',
                id: 'a',
              },
            ]}
            dismissToast={() => {}}
            toastLifeTimeMs={10000}
          />
        </>
      );
    };

    it('closes the flyout when the overlay mask is clicked', () => {
      cy.mount(<Flyout />);
      cy.get('[data-test-subj="flyoutSpec"]').should('be.visible');

      // wait and exists instead of be.visible are used here because cypress
      // thinks the overlay is covered due to our position: fixed style.
      // This is likely fixed in more recent versions of Cypress
      cy.wait(0);
      cy.get('.euiOverlayMask').should('exist').realClick({ position: 'left' });

      cy.get('[data-test-subj="flyoutSpec"]').should('not.exist');
    });

    it('does not close the flyout when `outsideClickCloses=false` and the overlay mask is clicked', () => {
      cy.mount(<Flyout outsideClickCloses={false} />);
      cy.get('.euiOverlayMask')
        .realClick()
        .then(() => {
          expect(cy.get('[data-test-subj="flyoutSpec"]').should('exist'));
        });
    });

    it('does not close the flyout when the overlay mask is only the target of mouseup', () => {
      cy.mount(<Flyout />);
      cy.get('[data-test-subj="itemD"]').realMouseDown().realMouseMove(-100, 0);
      cy.get('.euiOverlayMask')
        .realMouseUp()
        .then(() => {
          expect(cy.get('[data-test-subj="flyoutSpec"]').should('exist'));
        });
    });

    it('does not close the flyout when the toast is clicked when `ownFocus=true`', () => {
      cy.mount(<FlyoutWithToasts />);
      cy.get('[data-test-subj="toastCloseButton"]')
        .realClick()
        .then(() => {
          expect(cy.get('[data-test-subj="flyoutSpec"]').should('exist'));
        });
    });

    it('closes the flyout when the toast is clicked when `ownFocus=false`', () => {
      cy.mount(<FlyoutWithToasts ownFocus={false} outsideClickCloses={true} />);
      cy.get('[data-test-subj="toastCloseButton"]')
        .should('be.visible')
        .realClick();
      cy.get('[data-test-subj="flyoutSpec"]').should('not.exist');
    });
  });

  describe('EuiHeader shards', () => {
    const FlyoutWithHeader = ({
      children = childrenDefault,
      includeCollapsibleNav = false,
      ...rest
    }: {
      children?: React.ReactNode;
      includeCollapsibleNav?: boolean;
      includeFixedHeadersInFocusTrap?: boolean;
    }) => {
      const [isOpen, setIsOpen] = useState(false);
      const [navIsOpen, setNavIsOpen] = useState(false);

      // We need to toggle it in order to properly test
      // the expected focus behavior
      const collapsibleNav = (
        <EuiCollapsibleNav
          isOpen={navIsOpen}
          button={
            <EuiHeaderSectionItemButton
              data-test-subj="toggleNavButton"
              onClick={() => setNavIsOpen(!navIsOpen)}
            >
              <EuiIcon type={'menu'} size="m" aria-hidden="true" />
            </EuiHeaderSectionItemButton>
          }
          onClose={() => setNavIsOpen(false)}
        >
          <EuiCollapsibleNavGroup>
            <a href="#">Link A</a>
          </EuiCollapsibleNavGroup>
        </EuiCollapsibleNav>
      );

      return (
        <>
          <EuiHeader position="fixed">
            {includeCollapsibleNav && (
              <EuiHeaderSection>{collapsibleNav}</EuiHeaderSection>
            )}
            <EuiHeaderSection>
              <button
                data-test-subj="toggleFlyoutFromHeader"
                onClick={() => setIsOpen(!isOpen)}
              >
                Toggle flyout
              </button>
            </EuiHeaderSection>
          </EuiHeader>
          {isOpen ? (
            <EuiFlyout
              data-test-subj="flyoutSpec"
              onClose={() => setIsOpen(false)}
              {...rest}
            >
              {children}
            </EuiFlyout>
          ) : null}
        </>
      );
    };

    it('correctly focuses on the flyout wrapper when flyouts are toggled from headers', () => {
      cy.mount(<FlyoutWithHeader />);
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.focused().should('have.class', 'euiFlyout');
    });

    it('focuses the flyout wrapper when a pushed flyout becomes an overlay again', () => {
      const SwitchableFlyout = () => {
        const [isOpen, setIsOpen] = useState(false);
        const [type, setType] = useState<'overlay' | 'push'>('overlay');

        return (
          <>
            <EuiHeader position="fixed">
              <EuiHeaderSection>
                <button
                  data-test-subj="toggleFlyoutFromHeader"
                  onClick={() => setIsOpen(true)}
                >
                  Open flyout
                </button>
                <button
                  data-test-subj="switchType"
                  onClick={() => setType(type === 'push' ? 'overlay' : 'push')}
                >
                  Switch type
                </button>
              </EuiHeaderSection>
            </EuiHeader>
            {isOpen && (
              <EuiFlyout
                data-test-subj="flyoutSpec"
                type={type}
                pushMinBreakpoint="xs"
                onClose={() => setIsOpen(false)}
              >
                {childrenDefault}
              </EuiFlyout>
            )}
          </>
        );
      };

      cy.mount(<SwitchableFlyout />);
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.focused().should('have.class', 'euiFlyout');

      cy.get('[data-test-subj="switchType"]').click();
      cy.get('.euiOverlayMask').should('not.exist');
      cy.get('[data-test-subj="switchType"]').click();
      cy.get('.euiOverlayMask').should('exist');
      cy.focused().should('have.class', 'euiFlyout');
    });

    it('returns focus to the header toggle when the flyout closes', () => {
      cy.mount(<FlyoutWithHeader />);
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.focused().should('have.class', 'euiFlyout');
      cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();
      cy.focused().should(
        'have.attr',
        'data-test-subj',
        'toggleFlyoutFromHeader'
      );
    });

    it('automatically includes fixed EuiHeaders on the page as shards, including them in the tab rotation', () => {
      cy.mount(<FlyoutWithHeader />);
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.repeatRealPress('Tab', 6);
      cy.focused().should(
        'have.attr',
        'data-test-subj',
        'toggleFlyoutFromHeader'
      );
    });

    /**
     * @todo this fails with React 18, but passes with previous versions
     * Focus behaviour is different in React 18, depending on whether 1 or more flyouts are open
     *
     * @see https://github.com/elastic/eui/pull/8325#discussion_r1973266414
     * @see https://github.com/elastic/eui/issues/8376
     */
    it.skip('includes EuiCollapsibleNav items in tab rotation, inside EuiHeaders shards', () => {
      cy.viewport(800, 600);
      cy.mount(<FlyoutWithHeader includeCollapsibleNav> </FlyoutWithHeader>);
      // Open the collapsible nav
      // should be accessible by tabbing
      cy.get('[data-test-subj="toggleNavButton"]').click();
      cy.repeatRealPress('Tab', 2);
      cy.focused().should('have.text', 'Link A');
      cy.repeatRealPress('Tab', 1);
      cy.focused().should('have.attr', 'data-test-subj', 'toggleNavButton');
      // Open the flyout, without closing the collapsible nav;
      // nav should not be accessible by tabbing
      // though it's visible, behind the overlay
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.realPress('Tab');
      cy.focused().should('not.have.text', 'Link A');
      cy.realPress('Tab');
      cy.focused().should('not.have.text', 'Link A');
      cy.realPress('Tab');
      cy.focused().should(
        'have.attr',
        'data-test-subj',
        'toggleFlyoutFromHeader'
      );
    });

    it('does not shard fixed headers if `includeFixedHeadersInFocusTrap` is set to false', () => {
      cy.mount(<FlyoutWithHeader includeFixedHeadersInFocusTrap={false} />);
      cy.get('[data-test-subj="toggleFlyoutFromHeader"]').click();
      cy.repeatRealPress('Tab', 6);
      cy.focused().should('have.class', 'euiFlyout');
    });
  });

  describe('css variables', () => {
    const euiPushFlyoutOffsetInlineEnd = '--euiPushFlyoutOffsetInlineEnd';
    const euiPushFlyoutOffsetInlineStart = '--euiPushFlyoutOffsetInlineStart';

    it('sets the correct css variables for the flyout', () => {
      cy.mount(
        <Flyout
          type="push"
          hasTrigger={true}
          pushMinBreakpoint={'xs'}
          size={'100px'}
        />
      );

      cy.get(':root').cssVar(euiPushFlyoutOffsetInlineEnd).should('not.exist');
      cy.get(':root')
        .cssVar(euiPushFlyoutOffsetInlineStart)
        .should('not.exist');

      cy.get('[data-test-subj="flyoutSpecTrigger"]').click();

      cy.get(':root')
        .cssVar(euiPushFlyoutOffsetInlineStart)
        .should('not.exist');
      cy.get(':root')
        .cssVar(euiPushFlyoutOffsetInlineEnd)
        .should('eq', '100px');

      cy.get('[data-test-subj="euiFlyoutCloseButton"]').click();

      cy.get(':root').cssVar(euiPushFlyoutOffsetInlineEnd).should('not.exist');
      cy.get(':root')
        .cssVar(euiPushFlyoutOffsetInlineStart)
        .should('not.exist');

      cy.mount(
        <Flyout
          type="push"
          hasTrigger={true}
          pushMinBreakpoint={'xs'}
          size={'100px'}
          side={'left'}
        />
      );

      cy.get('[data-test-subj="flyoutSpecTrigger"]').click();

      cy.get(':root')
        .cssVar(euiPushFlyoutOffsetInlineStart)
        .should('eq', '100px');
      cy.get(':root').cssVar(euiPushFlyoutOffsetInlineEnd).should('not.exist');
    });
  });

  describe('Focus trap shards', () => {
    const INCLUDE_IN_FLYOUT_TRAP_FOCUS_DATA_ATTRIBUTE =
      'data-include-in-flyout-trap-focus';
    const INCLUDE_IN_FLYOUT_TRAP_FOCUS = {
      prop: {
        [INCLUDE_IN_FLYOUT_TRAP_FOCUS_DATA_ATTRIBUTE]: 'true',
      },
      attribute: INCLUDE_IN_FLYOUT_TRAP_FOCUS_DATA_ATTRIBUTE,
      selector: `[${INCLUDE_IN_FLYOUT_TRAP_FOCUS_DATA_ATTRIBUTE}="true"]`,
    };

    const FlyoutWithPopoverShard = () => {
      const { euiTheme } = useEuiTheme();

      const [isFlyoutOpen, setIsFlyoutOpen] = useState(false);
      const [isPopoverOpen, setIsPopoverOpen] = useState(false);

      return (
        <>
          <EuiPanel
            borderRadius="none"
            css={css`
              position: fixed;
              block-size: 100%;
              z-index: ${Number(euiTheme.levels.flyout) + 20};
            `}
            {...INCLUDE_IN_FLYOUT_TRAP_FOCUS.prop}
          >
            <EuiFlexGroup direction="column" gutterSize="m" wrap>
              <EuiButton onClick={() => setIsFlyoutOpen(true)}>
                Toggle flyout
              </EuiButton>
              <EuiPopover
                button={
                  <EuiButton onClick={() => setIsPopoverOpen(true)}>
                    Toggle popover
                  </EuiButton>
                }
                isOpen={isPopoverOpen}
                panelProps={{
                  ...INCLUDE_IN_FLYOUT_TRAP_FOCUS.prop,
                  'data-test-subj': 'popover-panel',
                }}
              >
                <EuiButton
                  data-test-subj="popover-confirm-action"
                  onClick={() => setIsPopoverOpen(false)}
                >
                  Confirm action
                </EuiButton>
                <EuiButton
                  color="danger"
                  data-test-subj="popover-destructive-action"
                  onClick={() => setIsPopoverOpen(false)}
                >
                  Destructive action
                </EuiButton>
              </EuiPopover>
            </EuiFlexGroup>
          </EuiPanel>
          {isFlyoutOpen && (
            <EuiFlyout
              data-test-subj="flyoutSpec"
              onClose={() => setIsFlyoutOpen(false)}
              includeSelectorInFocusTrap={[
                INCLUDE_IN_FLYOUT_TRAP_FOCUS.selector,
              ]}
            >
              <EuiFlyoutHeader hasBorder>
                <EuiTitle size="m">
                  <h2>Popover composition</h2>
                </EuiTitle>
              </EuiFlyoutHeader>
              <EuiFlyoutBody>
                <EuiText>
                  <p>These popovers are portalled outside the flyout DOM.</p>
                </EuiText>
              </EuiFlyoutBody>
            </EuiFlyout>
          )}
        </>
      );
    };

    it('includes popover panels in the focus trap when opened', () => {
      cy.mount(<FlyoutWithPopoverShard />);

      // 1. Open the flyout.
      cy.realPress('Tab');
      cy.realPress('Enter');
      cy.get('[data-test-subj="flyoutSpec"]').should('be.focused');

      // 2. Open the popover.
      cy.repeatRealPress('Tab', 4);
      cy.realPress('Enter');
      cy.get('[data-test-subj="popover-panel"]').should('exist');

      // 3. Tab from the popover trigger into the popover content.
      cy.realPress('Tab');
      cy.get('[data-test-subj="popover-confirm-action"]').should('be.focused');
    });
  });
});
