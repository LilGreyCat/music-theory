import { useState } from 'react';
import { DesktopRootNoteMenu } from '../../components/RootNoteMenu/DesktopRootNoteMenu';

export function Scales() {
  const [root, setRoot] = useState('C');
  //const [mode, setMode] = useState('Ionian');

  // whenever root or mode changes, refetch your scale…
  // …

  return (
    <>
      <DesktopRootNoteMenu root={root} onChange={setRoot} />
      {/* then your ModePicker, Generate button, and ScaleDisplay */}
    </>
  );
}
