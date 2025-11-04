import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appNumberOnly]',
  standalone: true
})
export class NumberOnlyDirective {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): boolean {
    const key = event.key;
    
    // Allow: backspace, delete, tab, escape, enter
    if (['Backspace', 'Delete', 'Tab', 'Escape', 'Enter'].includes(key)) {
      return true;
    }
    
    // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    if ((event.ctrlKey || event.metaKey) && ['a', 'c', 'v', 'x'].includes(key.toLowerCase())) {
      return true;
    }
    
    // Allow: home, end, left, right, up, down
    if (['Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) {
      return true;
    }
    
    // Allow: decimal point (only one)
    if (key === '.') {
      const target = event.target as HTMLInputElement;
      if (target.value.includes('.')) {
        event.preventDefault();
        return false;
      }
      return true;
    }
    
    // Ensure that it is a number
    if (!/^\d$/.test(key)) {
      event.preventDefault();
      return false;
    }
    
    return true;
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): boolean {
    const pastedData = event.clipboardData?.getData('text');
    
    if (pastedData && !/^\d*\.?\d*$/.test(pastedData)) {
      event.preventDefault();
      return false;
    }
    
    return true;
  }
}
