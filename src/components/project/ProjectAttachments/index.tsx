import React, { useState } from 'react';
import ReactPaginate from 'react-paginate';
import clsx from 'clsx';
import dayjs from 'dayjs';
import SwiperCore, { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import { mockup_projectFiles } from 'root/mockup/files';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import AddNewFolder from 'components/project/ProjectAttachments/AddNewFolder';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import FileInput from 'ui/@form/FileInput/FileInput';
import Input from 'ui/@form/Input/Input';
import DatePeriod, { DatePeriodPeriod } from 'ui/@form/date-period/date-period';
import { File } from 'ui/Attachment';
import CalendarSearch from 'ui/SVG/CalendarSearch';
import DownloadIcon from 'ui/SVG/DownloadIcon';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import TrashIcon from 'ui/SVG/TrashIcon';
import UploadIcon from 'ui/SVG/UploadIcon';
import ProjectAttachmentsItem from './ProjectAttachmentsItem';
import ProjectFolder from './ProjectFolder';
import styles from './styles/ProjectAttachments.module.scss';
import itemStyles from './styles/ProjectAttachmentsItem.module.scss';

interface ProjectAttachmentsProps {
  onClose?: () => void;
}

const foldersMockup = [
  { name: 'Very long file name', files: 123 },
  { name: 'Design', files: 249 },
  { name: 'Strategy', files: 133 },
  { name: 'Development', files: 25 },
  { name: 'Advertising', files: 11 },
  { name: 'Presentation', files: 152 },
  { name: 'Business', files: 523 },
];

// Config
const MAX_ELEMENTS_PER_PAGE = 4;
const COUNT_SHOW_PAGES = 4;

const ProjectAttachments: React.FC<ProjectAttachmentsProps> = ({ onClose }) => {
  const [search, setSearch] = useInput('');
  const [swiper, setSwiper] = useState<SwiperCore | null>(null);
  const [, setActiveSlide] = useState(0);
  const [page, setPage] = useState(0);
  const [period, setPeriod] = useState<DatePeriodPeriod>({
    start: null,
    end: null,
  });
  const [showCalendar, setShowCalendar] = useState(false);
  const addFolderPopup = usePopup();

  const swiperProps: SwiperProps = {
    slidesPerView: 6,
    allowTouchMove: false,
    modules: [Navigation],
    navigation: {
      prevEl: `.${styles.prevButton}`,
      nextEl: `.${styles.nextButton}`,
    },
    onInit: setSwiper,
    onSlideChange: (swiper) => setActiveSlide(swiper.activeIndex),
  };

  const handleNavPage = (next: number) => {
    let nextPage = page + next;

    if (nextPage !== 0) {
      setPage(nextPage);
    }
  };

  const handleChangePage = (page?: number) => {
    if (page !== undefined) {
      setPage(page);
    }
  };

  const formattedPeriod = (() => {
    if(period.start && period.end) {
      return  dayjs(period.start).format('DD') + ' - ' + dayjs(period.end).format('DD MMM');
    }

    return 'All time';
  })();

  return (
    <Popup className={styles.root} onClose={onClose}>
      <h2 className={styles.title}>Project Attachments</h2>
      {/* Folders */}
      <div className={styles.folders}>
        <div className={styles.row}>
          <h3 className={styles.smallTitle}>Folders</h3>
          <button className={styles.addBtn} onClick={addFolderPopup.open}>
            <PlusIcon />
            <span>Add Folder</span>
          </button>
        </div>
        <div
          className={clsx(styles.foldersList, {
            [styles['--start']]: swiper?.isBeginning,
            [styles['--end']]: swiper?.isEnd,
          })}
        >
          <Swiper className={styles.foldersSwiper} {...swiperProps}>
            {foldersMockup.map((item) => (
              <SwiperSlide className={styles.foldersItem} key={item.name}>
                <ProjectFolder name={item.name} files={item.files} />
              </SwiperSlide>
            ))}
          </Swiper>
          <NavButton className={styles.prevButton} data-visible={!swiper?.isBeginning} />
          <NavButton
            className={styles.nextButton}
            variant="next"
            data-visible={!swiper?.isEnd}
          />
        </div>
      </div>
      {/* Files */}
      <div className={styles.files}>
        <h3 className={styles.smallTitle}>All Files</h3>
        <div className={clsx(styles.row, styles.rowFiles)}>
          <Input
            placeholder="Search File"
            value={search}
            onChange={setSearch}
            className={styles.search}
            icon={<Magnifier className={styles.searchIcon} />}
          />
          <div className={styles.calendarPeriod}>
            <button
              className={styles.calendarPeriodBtn}
              onClick={setShowCalendar.bind(null, !showCalendar)}
            >
              <CalendarSearch />
              <span>{formattedPeriod}</span>
            </button>
            {showCalendar && (
              <DatePeriod
                period={period}
                onPeriodChange={setPeriod}
                onClose={setShowCalendar.bind(null, false)}
              />
            )}
          </div>
          <FileInput className={styles.addBtn}>
            <UploadIcon />
            <span>Upload Files</span>
          </FileInput>
        </div>
        {/* Files > List */}
        <div className={styles.filesTable}>
          <div className={clsx(styles.filesTitle, itemStyles.attch)}>
            <div className={itemStyles.checkboxCol}>
              <Checkbox active={false} className={itemStyles.checkbox} />
            </div>
            <div className={itemStyles.fileCol}>
              <p className={styles.filesTitleName}>Name</p>
            </div>
            <div className={itemStyles.sizeCol}>
              <p className={styles.filesTitleName}>Size</p>
            </div>
            <div className={itemStyles.dateCol}>
              <p className={styles.filesTitleName}>Date</p>
            </div>
            <div className={itemStyles.controlsCol}>
              <p className={styles.filesTitleLength}>
                {mockup_projectFiles.length} items
              </p>
            </div>
          </div>
          <ul className={clsx(styles.filesList, 'orange-scrollbar')}>
            {mockup_projectFiles.slice(page, MAX_ELEMENTS_PER_PAGE).map((file) => (
              <ProjectAttachmentsItem
                name={file.name}
                size={file.metadata?.size}
                createdAt={file.created_at}
                url={file.url}
                key={file.project_file_id}
              />
            ))}
          </ul>
          <ReactPaginate
            className={styles.paginate}
            pageClassName={styles.paginatePage}
            activeClassName={styles.paginatePageActive}
            pageCount={Math.ceil(mockup_projectFiles.length / MAX_ELEMENTS_PER_PAGE)}
            forcePage={page}
            marginPagesDisplayed={0}
            pageRangeDisplayed={COUNT_SHOW_PAGES}
            breakLabel={false}
            onClick={({ nextSelectedPage }) => handleChangePage(nextSelectedPage)}
            previousLabel={<NavButton onClick={() => handleNavPage(-1)} />}
            nextLabel={<NavButton variant="next" onClick={() => handleNavPage(1)} />}
          />
        </div>
      </div>
      <PopupBox active={addFolderPopup.active} onClose={addFolderPopup.close}>
        <AddNewFolder onClose={addFolderPopup.close} />
      </PopupBox>
    </Popup>
  );
};

export default ProjectAttachments;
