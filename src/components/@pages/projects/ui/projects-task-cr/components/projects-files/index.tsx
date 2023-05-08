import React from 'react';
import { ProjectsFilePreview } from '../projects-file-preview';
import { TaskFile } from '@samudai_xyz/gateway-consumer-types';
import { useScrollbar } from 'hooks/useScrollbar';
import FileInput from 'ui/@form/FileInput/FileInput';
import UploadIcon from 'ui/SVG/UploadIcon';
import css from './projects-files.module.scss';
import { toast } from 'utils/toast';
import { FileUploadType, StorageType } from 'utils/types/FileUpload';
import { uploadFile } from 'utils/fileupload/fileupload';

interface ProjectsFilesProps {
    taskId: string;
    files: TaskFile[];
    updateDetails: () => void;
    access?: boolean;
}

const validExtensions = ['pdf', 'doc', 'csv', 'xlsx', 'docx', 'png', 'jpg', 'jpeg'];

export const ProjectsFiles: React.FC<ProjectsFilesProps> = ({ taskId, files, updateDetails, access }) => {
    const { ref: listRef, isScrollbar } = useScrollbar<HTMLUListElement>();

    // const onRemove = (file: File) => {
    //     onChange(files.filter((f) => f !== file));
    // };

    const handleFileLoad = async (file: File | null) => {
        const ext = file?.name.split('.').pop();
        if (ext && !validExtensions.includes(ext))
            return toast('Failure', 5000, 'Invalid file type', '')();
        if (!file) return toast('Failure', 5000, 'Invalid file type', '')();
        if (file?.size > 1e7) return toast('Failure', 5000, 'File size too large', '')();
        toast('Attention', 5000, 'Uploading file...', '')();
        await uploadFile(
            file, 
            FileUploadType.TASK, 
            StorageType.IPFS, 
            taskId
        );
        toast('Success', 5000, 'File uploaded successfully', '')();
        updateDetails();
    };

    return (
        <div className={css.files}>
            <div className={css.files_head}>
                <h3 className={css.files_count}>{files.length} items</h3>
                {access && (
                    <FileInput
                        name="media"
                        onChange={handleFileLoad}
                        className={css.files_uploadBtn}
                    >
                        <UploadIcon />
                        <span>Upload Files</span>
                    </FileInput>
                )}
            </div>
            {files.length > 0 && (
                <ul className={css.files_list}>
                    {files.map((file) => (
                        <li className={css.files_item} key={file.task_file_id}>
                            <ProjectsFilePreview 
                                file={file} 
                            />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
