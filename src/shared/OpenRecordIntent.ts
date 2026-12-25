export type OpenRecordIntent = {
  readonly type: "open_record";
  readonly protocolVersion: number;
  readonly recordId: string;
};
