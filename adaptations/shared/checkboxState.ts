// Checkbox state for the WebWriter adapters. Distributed under GPL-3.0.
import FireListener from '../../../scenery/js/listeners/FireListener.js';
import type Checkbox from '../../../sun/js/Checkbox.js';

/**
 * The checked state of `checkbox`. Release checkboxes keep their Property in a constructor closure, so this reads the
 * accessible checked state and changes it with the checkbox's own input listener, as a click does.
 */
export default function checkboxState( checkbox: Checkbox ): { value: boolean } {
  const listener = checkbox.getInputListeners().find( candidate => candidate instanceof FireListener ) as FireListener | undefined;
  if ( !listener ) { throw new Error( 'The checkbox has no input listener.' ); }
  return {
    get value(): boolean { return checkbox.pdomChecked; },
    set value( value: boolean ) {
      if ( value !== checkbox.pdomChecked ) { listener.fire( null ); }
    }
  };
}
