import {
  Text,
  View,
  FlatList,
} from "react-native";
import { useTheme } from "../../../src/theme";
import {
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import { LedgerItemProps } from './ledger-item';

import LedgerItem from './ledger-item';

import mockedJson from './mock-ledger-data.json'
import { useLedgers } from "../../../src/ledgers";

function renderLedgerItem({ item }: { item: LedgerItemProps }) {
  return (<LedgerItem id={item.id} quant={item.quant} reason={item.reason} created={item.created} givenToName={item.givenToName} givenByName={item.givenByName} />)
}

export default function Ledger() {
  const { styles } = useTheme();

  const { entries, loading } = useLedgers();
  if (loading && entries === null) {
    return <Text style={styles.subh}>loading ledger...</Text>;
  }

  return (
    <FlatList
      data={entries ?? []}
      renderItem={renderLedgerItem}
      keyExtractor={item => item.id}
    />
  )
}