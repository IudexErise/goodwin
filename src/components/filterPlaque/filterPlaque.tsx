"use client";
import React, { Dispatch, SetStateAction } from "react";
import styles from "./filterPlaque.module.scss";
import FilterExpanded from "../filterExpanded/filterExpanded";

interface FilterPlaqueProps {
  name: string;
  special?: string;
  listType: string;
  checkboxData: string[];
  radioData: { actionValue: string; label: string }[];
  currentExtended: string;
  setCurrentExtended: Dispatch<SetStateAction<string>>;
  twoColumns?: boolean;
}

export default function FilterPlaque({
  name,
  special,
  listType,
  checkboxData,
  radioData,
  currentExtended,
  setCurrentExtended,
  twoColumns,
}: FilterPlaqueProps) {
  const handleClick = () => {
    if (currentExtended === name) {
      setCurrentExtended("");
    } else {
      setCurrentExtended(name);
    }
  };

  return (
    <div className={`${styles.filterContainer}`}>
      <div className={styles.filterButton} onClick={() => handleClick()}>
        {special === "date" && (
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 23C6 23.5523 6.44772 24 7 24H11.6667C12.219 24 12.6667 23.5523 12.6667 23V22.3333C12.6667 21.781 12.219 21.3333 11.6667 21.3333H7C6.44771 21.3333 6 21.781 6 22.3333V23ZM7 8C6.44772 8 6 8.44772 6 9V9.66667C6 10.219 6.44772 10.6667 7 10.6667H25C25.5523 10.6667 26 10.219 26 9.66667V9C26 8.44772 25.5523 8 25 8H7ZM6 16.3333C6 16.8856 6.44772 17.3333 7 17.3333H18.3333C18.8856 17.3333 19.3333 16.8856 19.3333 16.3333V15.6667C19.3333 15.1144 18.8856 14.6667 18.3333 14.6667H7C6.44771 14.6667 6 15.1144 6 15.6667V16.3333Z"
              fill="white"
            />
          </svg>
        )}
        {special === "historyOf" && (
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.6273 7.13727L14.0587 6L13.49 7.13727L12.3528 7.27943L13.3013 8.08461L12.9214 9.4118L14.0587 8.65438L15.196 9.4118L14.8161 8.08461L15.7646 7.27943L14.6273 7.13727ZM24.1053 19.2674L23.1568 17.3727L22.2083 19.2674L20.3137 19.5051L21.8933 20.8482L21.2621 23.059L23.1568 21.7955L25.0515 23.059L24.4203 20.8482L26 19.5051L24.1053 19.2674ZM9.69953 9.79052L8.94098 8.27454L8.18242 9.79052L6.66644 9.98044L7.92994 11.054L7.425 12.8236L8.94098 11.8126L10.457 12.8236L9.95201 11.054L11.2155 9.98044L9.69953 9.79052ZM6 21.9218C6 22.5291 6.23655 23.1 6.66644 23.5299L8.47015 25.3336C8.90003 25.7634 9.47094 26 10.0782 26C10.6855 26 11.2565 25.7634 11.6863 25.3336L24.8627 12.1572C25.2926 11.7273 25.5292 11.1564 25.5292 10.5491C25.5292 9.94177 25.2926 9.37086 24.8627 8.94098L23.059 7.13727C22.1992 6.27749 20.7026 6.27749 19.8428 7.13727L6.66644 20.3137C6.23655 20.7435 6 21.3145 6 21.9218ZM21.4509 8.74537L23.2546 10.5491L19.1764 14.6273L17.3727 12.8236L21.4509 8.74537Z"
              fill="white"
            />
          </svg>
        )}
        <span className={styles.filterName}>{name}</span>
        {currentExtended === name ? (
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M23.1862 20.1705C23.6046 19.7312 23.6046 19.0188 23.1862 18.5795L16.7576 11.8295C16.3392 11.3902 15.6608 11.3902 15.2424 11.8295L8.81382 18.5795C8.3954 19.0188 8.3954 19.7312 8.81382 20.1705C9.23223 20.6098 9.91062 20.6098 10.329 20.1705L16 14.216L21.671 20.1705C22.0894 20.6098 22.7678 20.6098 23.1862 20.1705Z"
              fill="white"
            />
          </svg>
        ) : (
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.81381 11.8295C8.3954 12.2688 8.3954 12.9812 8.81381 13.4205L15.2424 20.1705C15.6608 20.6098 16.3392 20.6098 16.7576 20.1705L23.1862 13.4205C23.6046 12.9812 23.6046 12.2688 23.1862 11.8295C22.7678 11.3902 22.0894 11.3902 21.671 11.8295L16 17.784L10.329 11.8295C9.91062 11.3902 9.23223 11.3902 8.81381 11.8295Z"
              fill="white"
            />
          </svg>
        )}
      </div>
      {currentExtended === name && (
        <FilterExpanded
          className={styles.expanded}
          listName={name}
          listType={listType}
          checkboxData={checkboxData}
          radioData={radioData}
          twoColumns={twoColumns}
        />
      )}
    </div>
  );
}
