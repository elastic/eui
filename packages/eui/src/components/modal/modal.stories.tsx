/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { MouseEvent, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiFieldText, EuiForm, EuiFormRow, EuiTextArea } from '../form';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiTitle } from '../title';

import { EuiModalHeader } from './modal_header';
import { EuiModalHeaderTitle } from './modal_header_title';
import { EuiModalBody } from './modal_body';
import { EuiModalFooter } from './modal_footer';
import { EuiModal, EuiModalProps } from './modal';
import { VRT_SELECTORS } from '../../../.storybook/vrt';
import { EuiFlexGroup } from '../flex';

const meta: Meta<EuiModalProps> = {
  title: 'Layout/EuiModal/EuiModal',
  component: EuiModal,
  argTypes: {
    // TODO: the `maxWidth` prop takes many different types (bool, string, number)
  },
  // Component defaults
  args: {
    role: 'dialog',
    maxWidth: true,
  },
  parameters: {
    vrt: {
      // Modal is rendered in a portal
      selector: VRT_SELECTORS.portal,
    },
  },
};

export default meta;
type Story = StoryObj<EuiModalProps>;

const onClose = action('onClose');

export const Playground: Story = {
  args: {
    children: (
      <>
        <EuiModalHeader>
          <EuiModalHeaderTitle id="modalTitleId">
            Modal title
          </EuiModalHeaderTitle>
        </EuiModalHeader>

        <EuiModalBody>Modal body</EuiModalBody>

        <EuiModalFooter>
          <EuiButton fill>Modal footer</EuiButton>
        </EuiModalFooter>
      </>
    ),
    'aria-labelledby': 'modalTitleId',
  },
};

export const ToggleExample: Story = {
  args: {
    children: (
      <>
        <EuiModalHeader>
          <EuiModalHeaderTitle id="modalTitleId">
            Modal title
          </EuiModalHeaderTitle>
        </EuiModalHeader>

        <EuiModalBody>Modal body</EuiModalBody>

        <EuiModalFooter>
          <EuiButton onClick={onClose} fill>
            Modal footer
          </EuiButton>
        </EuiModalFooter>
      </>
    ),
    'aria-labelledby': 'modalTitleId',
  },
  render: (args) => <StatefulModal {...args} />,
};

export const InitialFocus: Story = {
  args: {
    initialFocus: '[name=popfirst]',
    'aria-labelledby': 'modalTitleId',
  },
  render: (args) => {
    const handleOnSubmit = (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      action('onSubmit')();
    };
    return (
      <StatefulModal aria-labelledby="modalTitleId" {...args}>
        <EuiModalHeader>
          <EuiModalHeaderTitle id="modalTitleId">
            Modal title
          </EuiModalHeaderTitle>
        </EuiModalHeader>

        <EuiModalBody>
          <EuiForm id="modalFormId" component="form">
            <EuiFormRow label="A text field">
              <EuiFieldText name="popfirst" />
            </EuiFormRow>
          </EuiForm>
        </EuiModalBody>

        <EuiModalFooter>
          <EuiButtonEmpty onClick={action('onCancel')}>Cancel</EuiButtonEmpty>

          <EuiButton
            type="submit"
            form="modalFormId"
            fill
            onClick={handleOnSubmit}
          >
            Save
          </EuiButton>
        </EuiModalFooter>
      </StatefulModal>
    );
  },
};

export const ManualReturnFocus: Story = {
  parameters: {
    codeSnippet: {
      snippet: `<EuiModal {{...STORY_ARGS}} focusTrapProps={{
          returnFocus: () => {
            if (manualTriggerRef.current) {
              manualTriggerRef.current.focus();
              return false;
            }

            return true;
          }
        }} />
      `,
    },
    vrt: {
      skip: true, // used for functional testing only
    },
  },
  render: function Render(args) {
    const manualTriggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setOpen] = useState(false);

    return (
      <>
        <EuiFlexGroup>
          <EuiButton onClick={() => setOpen(true)}>Modal trigger</EuiButton>
          <EuiButton buttonRef={manualTriggerRef}>Custom trigger</EuiButton>
        </EuiFlexGroup>

        {isOpen && (
          <EuiModal
            aria-labelledby="modalTitleId"
            {...args}
            onClose={() => setOpen(false)}
            focusTrapProps={{
              returnFocus: () => {
                if (manualTriggerRef.current) {
                  manualTriggerRef.current.focus();
                  return false; // Prevents the default return focus behavior
                }
                return true; // Fallback to default behavior
              },
            }}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle>Modal title</EuiModalHeaderTitle>
            </EuiModalHeader>

            <EuiModalBody>Modal body</EuiModalBody>

            <EuiModalFooter>
              <EuiButton fill>Modal footer</EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
};

/* Story content components */

const StatefulModal = (props: EuiModalProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <EuiButton size="s" onClick={() => setIsOpen(!isOpen)}>
        Toggle Modal
      </EuiButton>
      {isOpen && (
        <EuiModal
          {...props}
          onClose={(...args) => {
            setIsOpen(false);
            onClose(...args);
          }}
        />
      )}
    </>
  );
};

export const Basic: Story = {
  args: { maxWidth: true },
  argTypes: {
    maxWidth: { control: 'select', options: [true, false, 400, 800] },
  },
  render: function Render({ maxWidth }: EuiModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        {isOpen && (
          <EuiModal
            aria-labelledby="modalTitleId"
            maxWidth={maxWidth}
            onClose={() => setIsOpen(false)}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="modalTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              Name your dashboard so you can find it later.
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton fill onClick={() => setIsOpen(false)}>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithForm: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        {isOpen && (
          <EuiModal
            aria-labelledby="modalFormTitleId"
            onClose={() => setIsOpen(false)}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="modalFormTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              <EuiForm id="modalFormId" component="form">
                <EuiFormRow label="Name">
                  <EuiFieldText name="name" />
                </EuiFormRow>
              </EuiForm>
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton type="submit" form="modalFormId" fill>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithInitialFocus: Story = {
  render: function Render(_args: EuiModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        {isOpen && (
          <EuiModal
            aria-labelledby="initialFocusTitleId"
            initialFocus="[name=dashboardName]"
            onClose={() => setIsOpen(false)}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="initialFocusTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              <EuiForm id="initialFocusFormId" component="form">
                <EuiFormRow label="Description">
                  <EuiFieldText name="description" />
                </EuiFormRow>
                <EuiFormRow label="Name">
                  <EuiFieldText name="dashboardName" />
                </EuiFormRow>
              </EuiForm>
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton fill onClick={() => setIsOpen(false)}>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithReturnFocus: Story = {
  render: function Render(_args: EuiModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const returnFocusRef = useRef<HTMLButtonElement>(null);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        <EuiButtonEmpty buttonRef={returnFocusRef}>Dashboards</EuiButtonEmpty>
        {isOpen && (
          <EuiModal
            aria-labelledby="returnFocusTitleId"
            focusTrapProps={{
              returnFocus: () => {
                if (returnFocusRef.current) {
                  returnFocusRef.current.focus();
                  return false;
                }
                return true;
              },
            }}
            onClose={() => setIsOpen(false)}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="returnFocusTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              Focus moves to the &quot;Dashboards&quot; button when you close
              this modal.
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton fill onClick={() => setIsOpen(false)}>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithCustomWidth: Story = {
  render: function Render(_args: EuiModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        {isOpen && (
          <EuiModal
            aria-labelledby="customWidthTitleId"
            onClose={() => setIsOpen(false)}
            style={{ width: 800 }}
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="customWidthTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              Pass <code>style.width</code> when the modal does not grow wide
              enough for its contents.
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton fill onClick={() => setIsOpen(false)}>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const OutsideClickCloses: Story = {
  render: function Render(_args: EuiModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
        {isOpen && (
          <EuiModal
            aria-labelledby="outsideClickTitleId"
            onClose={() => setIsOpen(false)}
            outsideClickCloses
          >
            <EuiModalHeader>
              <EuiModalHeaderTitle id="outsideClickTitleId">
                Save dashboard
              </EuiModalHeaderTitle>
            </EuiModalHeader>
            <EuiModalBody>
              Click the mask outside the modal to close it.
            </EuiModalBody>
            <EuiModalFooter>
              <EuiButtonEmpty onClick={() => setIsOpen(false)}>
                Cancel
              </EuiButtonEmpty>
              <EuiButton fill onClick={() => setIsOpen(false)}>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SaveDashboardModal: Story = {
  render: (_args: EuiModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Save dashboard</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiFormRow label="Name">
          <EuiFieldText />
        </EuiFormRow>
        <EuiFormRow label="Description">
          <EuiTextArea />
        </EuiFormRow>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton fill>Save</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const MultiStepFormInModal: Story = {
  render: (_args: EuiModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Add a team member</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiTitle size="s">
          <h3>Step 1 of 3: the basics</h3>
        </EuiTitle>
        <EuiSpacer />
        <EuiFormRow label="Name">
          <EuiFieldText />
        </EuiFormRow>
        <EuiFormRow label="Email">
          <EuiFieldText />
        </EuiFormRow>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton fill>Continue to step 2</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const SaveChangesConfirmation: Story = {
  render: (_args: EuiModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Save changes before leaving?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>If you don't save, your changes will be lost.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Leave anyway</EuiButtonEmpty>
        <EuiButton fill>Save changes</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const SuccessMessageModal: Story = {
  render: (_args: EuiModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Great!</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>Your dashboard has been successfully created.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButton fill>Close</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};
