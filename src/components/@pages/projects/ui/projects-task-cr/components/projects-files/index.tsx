import React from 'react';
import { useScrollbar } from 'hooks/useScrollbar';
import FileInput from 'ui/@form/FileInput/FileInput';
import DownloadIcon from 'ui/SVG/DownloadIcon';
import TrashIcon from 'ui/SVG/TrashIcon';
import UploadIcon from 'ui/SVG/UploadIcon';
import { FileHelper } from 'utils/helpers/FileHelper';
import css from './projects-files.module.scss';

interface ProjectsFilesProps {
    files: File[];
    onChange: (files: File[]) => void;
}

export const ProjectsFiles: React.FC<ProjectsFilesProps> = ({ files, onChange }) => {
    const { ref: listRef, isScrollbar } = useScrollbar<HTMLUListElement>();

    const onRemove = (file: File) => {
        onChange(files.filter((f) => f !== file));
    };

    return (
        <div className={css.files}>
            <div className={css.files_head}>
                <h3 className={css.files_count}>67 items</h3>
                <FileInput
                    name="media"
                    onChange={(file) => onChange([...files, file])}
                    className={css.files_uploadBtn}
                >
                    <UploadIcon />
                    <span>Upload Files</span>
                </FileInput>
            </div>
            {files.length > 0 && (
                <ul className={css.files_list}>
                    {files.map((file) => {
                        const fileURL = URL.createObjectURL(file);
                        return (
                            <li className={css.files_item} key={file.name}>
                                <div className={css.files_icon}>
                                    <img src={FileHelper.getIcon(file.name)} alt="file" />
                                </div>
                                <p className={css.files_name}>
                                    {FileHelper.getOnlyFileName(file.name)}
                                </p>
                                <p className={css.files_size}>{(file.size / 1000).toFixed(1)} KB</p>
                                <a download={fileURL} href={fileURL} className={css.files_download}>
                                    <DownloadIcon />
                                </a>
                                <button
                                    className={css.files_removeBtn}
                                    onClick={onRemove.bind(null, file)}
                                >
                                    <TrashIcon />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};
