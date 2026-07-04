import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';

//Define an interface  that component should
// implement if they have unsaved changes
export interface canComponentDeactivate{
  canDeactivateCustom: ()=> boolean | Observable<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<canComponentDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
 
console.log("unsavedChangesGuard deactivate is called ...");
 console.log("canDeactivateCustom is ", component.canDeactivateCustom);
 // if component.canDeactivate is true, unsaved changes, it will not go on another tab, 
 // if not, it will go to another tab.
  return component.canDeactivateCustom ? component.canDeactivateCustom() : true;


};
