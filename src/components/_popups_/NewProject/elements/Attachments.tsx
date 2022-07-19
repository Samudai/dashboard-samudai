import { getFileExt, getImageByFilename } from 'root/utils/comps/attachments';
import { formatOverflowText } from 'root/utils/format';
import CloseButton from 'ui/CloseButton/CloseButton';
import PlusIcon from 'ui/SVG/PlusIcon';
import { AttachmentsProps } from '../types';
import './Attachments.scss';

const Attachments: React.FC<AttachmentsProps> = ({
  attachments,
  setAttachments,
}) => {
  const onSelectedFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachments([...attachments, e.target.files[0]]);
      e.target.value = '';
    }
  };

  const onRemoveFile = (file: File) => {
    setAttachments(attachments.filter((f) => f.name !== file.name));
  };

  return (
    <div className="new-project-attachment">
      <label className="new-project-attachment__item" htmlFor="new-project-attachment-file">
        <div className="new-project-attachment__block">
          <PlusIcon />
        </div>
        <p className="new-project-attachment__text">Add new files</p>
        <input
          onChange={onSelectedFile}
          type="file"
          id="new-project-attachment-file"
          className="new-project-attachment__input"
        />
      </label>
      <div className="new-project-attachment__list no-scrollbar">
        {attachments.map((a) => {
          const [name, ext] = getFileExt(a.name);
          const img = getImageByFilename(a.name);
          return (
            <div
              className="new-project-attachment__item new-project-attachment__item_file"
              key={name}
            >
              <CloseButton
                className="new-project-attachment__remove"
                onClick={() => onRemoveFile(a)}
              />
              <div className="new-project-attachment__block">
                {img && <img src={img} alt="img" />}
              </div>
              <p className="new-project-attachment__text">
                {formatOverflowText(name || '', 13)}
                <span>.{ext}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Attachments;
