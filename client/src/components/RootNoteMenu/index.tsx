import { DesktopRootNoteMenu } from './DesktopRootNoteMenu';
import { MobileRootNoteMenu } from './MobileRootNoteMenu';

export const RootNoteMenu = () => {
    return (
        <>
          <DesktopRootNoteMenu />
          <MobileRootNoteMenu />
        </>
    );
};