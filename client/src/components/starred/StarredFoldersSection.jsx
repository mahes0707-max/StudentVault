import React, { useEffect, useRef, useState } from "react";

import {
  Folder,
  Star,
  MoreVertical,
  ExternalLink,
  X,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  getStarredFolders,
  toggleStarFolder,
} from "../../services/folderService";


export default function StarredFoldersSection() {

  const [folders, setFolders] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);

  const containerRef = useRef(null);

  const navigate = useNavigate();


  // ==========================================
  // FETCH STARRED FOLDERS
  // ==========================================

  const fetchStarredFolders = async () => {

    try {

      const response =
        await getStarredFolders();

      setFolders(
        response.folders || []
      );

    } catch (error) {

      console.error(
        "Failed to fetch starred folders:",
        error.response?.data ||
        error.message
      );
    }
  };


  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {

    fetchStarredFolders();

  }, []);


  // ==========================================
  // CLOSE MENU OUTSIDE CLICK
  // ==========================================

  useEffect(() => {

    const handleOutsideClick = (
      event
    ) => {

      if (
        containerRef.current &&
        !containerRef.current.contains(
          event.target
        )
      ) {

        setOpenMenu(null);

      }

    };


    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

    };

  }, []);


  // ==========================================
  // REMOVE FROM STARRED
  // ==========================================

  const handleRemoveStarred =
    async (folderId) => {

      try {

        await toggleStarFolder(
          folderId
        );


        setFolders((prev) =>
          prev.filter(
            (folder) =>
              folder._id !== folderId
          )
        );


        setOpenMenu(null);


      } catch (error) {

        console.error(
          "Failed to remove folder from starred:",
          error.response?.data ||
          error.message
        );

      }

    };


  // ==========================================
  // OPEN FOLDER
  // ==========================================

  const handleOpenFolder = (
    folderId
  ) => {

    navigate(
      `/dashboard/folders/${folderId}`
    );

    setOpenMenu(null);

  };


  return (

    <div
      ref={containerRef}
      className="
        bg-[#1E1B4B]/60
        border
        border-white/10
        rounded-[20px]
        p-6
      "
    >

      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between
          mb-5
        "
      >

        <h2
          className="
            text-base
            font-semibold
            text-white
          "
        >
          Starred Folders
        </h2>

      </div>


      {/* Folders */}

      {folders.length > 0 ? (

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-5
            gap-4
          "
        >

          {folders.map(
            (folder) => {

              const isMenuOpen =
                openMenu === folder._id;


              return (

                <div
                  key={folder._id}
                  className="
                    group
                    relative
                    bg-white/5
                    hover:bg-white/[0.08]
                    border
                    border-white/10
                    hover:border-[#8B5CF6]/40
                    rounded-2xl
                    p-4
                    transition-all
                    duration-300
                    hover:-translate-y-1
                  "
                >


                  {/* Top */}

                  <div
                    className="
                      flex
                      items-start
                      justify-between
                      mb-3
                    "
                  >


                    {/* Folder Icon */}

                    <span
                      className="
                        flex
                        items-center
                        justify-center
                        w-10
                        h-10
                        rounded-xl
                        bg-[#8B5CF6]/20
                      "
                    >

                      <Folder
                        className="
                          w-5
                          h-5
                          text-[#8B5CF6]
                        "
                        fill="#8B5CF6"
                      />

                    </span>


                    {/* Actions */}

                    <div
                      className="
                        flex
                        items-center
                        gap-0.5
                      "
                    >


                      {/* Star */}

                      <span
                        className="
                          flex
                          items-center
                          justify-center
                          w-7
                          h-7
                        "
                      >

                        <Star
                          className="
                            w-4
                            h-4
                            fill-[#F59E0B]
                            text-[#F59E0B]
                          "
                        />

                      </span>


                      {/* Menu */}

                      <div
                        className="
                          relative
                        "
                      >

                        <button
                          type="button"

                          onClick={(e) => {

                            e.stopPropagation();

                            setOpenMenu(
                              isMenuOpen
                                ? null
                                : folder._id
                            );

                          }}

                          className="
                            flex
                            items-center
                            justify-center
                            w-7
                            h-7
                            rounded-lg
                            text-[#94A3B8]
                            hover:bg-white/10
                            hover:text-white
                            transition-colors
                          "
                        >

                          <MoreVertical
                            className="
                              w-4
                              h-4
                            "
                          />

                        </button>


                        {/* Dropdown */}

                        {isMenuOpen && (

                          <div
                            onClick={(e) =>
                              e.stopPropagation()
                            }

                            className="
                              absolute
                              right-0
                              top-8
                              w-40
                              bg-[#1E1B4B]
                              border
                              border-white/10
                              rounded-xl
                              shadow-xl
                              py-1.5
                              z-50
                            "
                          >


                            {/* Open */}

                            <button
                              type="button"

                              onClick={() =>
                                handleOpenFolder(
                                  folder._id
                                )
                              }

                              className="
                                flex
                                items-center
                                gap-2.5
                                w-full
                                px-3.5
                                py-2
                                text-xs
                                text-white
                                hover:bg-white/5
                              "
                            >

                              <ExternalLink
                                className="
                                  w-3.5
                                  h-3.5
                                "
                              />

                              Open

                            </button>


                            {/* Remove Star */}

                            <button
                              type="button"

                              onClick={() =>
                                handleRemoveStarred(
                                  folder._id
                                )
                              }

                              className="
                                flex
                                items-center
                                gap-2.5
                                w-full
                                px-3.5
                                py-2
                                text-xs
                                text-white
                                hover:bg-white/5
                              "
                            >

                              <X
                                className="
                                  w-3.5
                                  h-3.5
                                "
                              />

                              Remove from starred

                            </button>


                          </div>

                        )}

                      </div>

                    </div>

                  </div>


                  {/* Folder Name */}

                  <p
                    className="
                      text-sm
                      font-semibold
                      text-white
                      truncate
                      mb-0.5
                    "
                  >

                    {folder.name}

                  </p>


                  <p
                    className="
                      text-xs
                      text-[#94A3B8]
                    "
                  >

                    Starred folder

                  </p>


                </div>

              );

            }
          )}

        </div>

      ) : (

        /* Empty State */

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            py-10
            text-center
          "
        >

          <div
            className="
              flex
              items-center
              justify-center
              w-12
              h-12
              rounded-xl
              bg-[#8B5CF6]/15
              mb-3
            "
          >

            <Star
              className="
                w-5
                h-5
                text-[#F59E0B]
              "
            />

          </div>


          <p
            className="
              text-sm
              font-medium
              text-white
            "
          >

            No starred folders

          </p>


          <p
            className="
              mt-1
              text-xs
              text-[#94A3B8]
            "
          >

            Starred folders will appear here.

          </p>

        </div>

      )}

    </div>

  );

}